import { Ionicons } from "@expo/vector-icons";
import { Audio, InterruptionModeAndroid, InterruptionModeIOS } from "expo-av";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
	ActivityIndicator,
	Image,
	Share,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";

export default function SongDetails() {
	const { title, artist, album_cover, preview_url, genre } =
		useLocalSearchParams();
	const router = useRouter();

	const [sound, setSound] = useState<Audio.Sound | null>(null);
	const [isPlaying, setIsPlaying] = useState(false);
	const [isLoadingAudio, setIsLoadingAudio] = useState(false);

	// Konfiguracja globalna audio (opcjonalna, ale dobra praktyka)
	useEffect(() => {
		Audio.setAudioModeAsync({
			allowsRecordingIOS: false,
			staysActiveInBackground: false,
			interruptionModeIOS: InterruptionModeIOS.DoNotMix,
			playsInSilentModeIOS: true,
			shouldDuckAndroid: true,
			interruptionModeAndroid: InterruptionModeAndroid.DoNotMix,
			playThroughEarpieceAndroid: false,
		});

		// Sprzątanie po wyjściu z ekranu
		return () => {
			if (sound) {
				sound.unloadAsync();
			}
		};
	}, [sound]);

	async function handlePlayPause() {
		try {
			if (sound) {
				if (isPlaying) {
					await sound.pauseAsync();
					setIsPlaying(false);
				} else {
					await sound.playAsync();
					setIsPlaying(true);
				}
			} else {
				if (!preview_url) return;

				setIsLoadingAudio(true);
				const { sound: newSound } = await Audio.Sound.createAsync(
					{
						uri: preview_url as string,
						headers: {
							"User-Agent":
								"Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1",
							Referer: "https://www.deezer.com/",
						},
					},
					{ shouldPlay: true },
				);

				setSound(newSound);
				setIsPlaying(true);
				setIsLoadingAudio(false);

				newSound.setOnPlaybackStatusUpdate((status) => {
					if (status.isLoaded && status.didJustFinish) {
						setIsPlaying(false);
						newSound.setPositionAsync(0); // Przewiń na początek
					}
				});
			}
		} catch (error) {
			console.error("Error playing audio:", error);
			setIsLoadingAudio(false);
		}
	}

	const handleShare = async () => {
		await Share.share({
			message: `Check out this vibe: ${title} by ${artist}`,
		});
	};

	return (
		<View style={styles.container}>
			<TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
				<Ionicons name="arrow-back" size={28} color="white" />
			</TouchableOpacity>

			<Image source={{ uri: album_cover as string }} style={styles.cover} />

			<View style={styles.infoContainer}>
				<Text style={styles.title}>{title}</Text>
				<Text style={styles.artist}>{artist}</Text>
				{genre && (
					<View style={styles.badge}>
						<Text style={styles.badgeText}>{genre}</Text>
					</View>
				)}
			</View>

			<View style={styles.controls}>
				<Ionicons name="shuffle" size={30} color="#777" />
				<Ionicons name="play-skip-back" size={40} color="white" />

				<TouchableOpacity
					style={[styles.playButton, !preview_url && { opacity: 0.5 }]}
					onPress={handlePlayPause}
					disabled={isLoadingAudio || !preview_url}
				>
					{isLoadingAudio ? (
						<ActivityIndicator color="black" />
					) : (
						<Ionicons
							name={isPlaying ? "pause" : "play"}
							size={50}
							color="black"
						/>
					)}
				</TouchableOpacity>

				<Ionicons name="play-skip-forward" size={40} color="white" />

				<TouchableOpacity onPress={handleShare}>
					<Ionicons name="share-social" size={30} color="#777" />
				</TouchableOpacity>
			</View>

			{!preview_url && (
				<Text style={{ color: "#555", marginTop: 20 }}>
					Preview unavailable
				</Text>
			)}
		</View>
	);
}

// ... Twoje style (zostają bez zmian, dodałem tylko style dla ActivityIndicator wewnątrz playButton)
const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#121212",
		alignItems: "center",
		padding: 20,
	},
	backButton: { alignSelf: "flex-start", marginTop: 40, marginBottom: 20 },
	cover: {
		width: 300,
		height: 300,
		borderRadius: 15,
		marginTop: 20,
		elevation: 10,
	},
	infoContainer: { alignItems: "center", marginTop: 30 },
	title: {
		color: "white",
		fontSize: 26,
		fontWeight: "bold",
		textAlign: "center",
	},
	artist: { color: "#b3b3b3", fontSize: 20, marginTop: 5 },
	badge: {
		backgroundColor: "#1DB954",
		paddingHorizontal: 12,
		paddingVertical: 4,
		borderRadius: 20,
		marginTop: 15,
	},
	badgeText: { color: "black", fontWeight: "bold", fontSize: 12 },
	controls: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		width: "100%",
		marginTop: 50,
	},
	playButton: {
		backgroundColor: "white",
		width: 80,
		height: 80,
		borderRadius: 40,
		justifyContent: "center",
		alignItems: "center",
	},
});
