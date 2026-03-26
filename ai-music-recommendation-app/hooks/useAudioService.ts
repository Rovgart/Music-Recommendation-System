import { usePlayerStore } from "@/store/usePlayerStore";
import { Audio } from "expo-av";
import { useEffect, useState } from "react";

export const useAudioService = () => {
	const { currentTrack, isPlaying, setPlaying } = usePlayerStore();
	const [sound, setSound] = useState<Audio.Sound | null>(null);

	useEffect(() => {
		if (currentTrack?.preview) {
			loadAndPlay(currentTrack.preview);
		} else {
			stopAndUnload();
		}
	}, [currentTrack?.preview]);

	useEffect(() => {
		if (sound) {
			if (isPlaying) {
				sound.playAsync();
			} else {
				sound.pauseAsync();
			}
		}
	}, [isPlaying, sound]);

	async function loadAndPlay(url: string) {
		try {
			if (sound) {
				await sound.unloadAsync();
			}

			await Audio.setAudioModeAsync({
				playsInSilentModeIOS: true,
				staysActiveInBackground: false,
				interruptionModeIOS: 1,
				interruptionModeAndroid: 1,
			});

			const { sound: newSound } = await Audio.Sound.createAsync(
				{ uri: url },
				{ shouldPlay: true },
			);

			setSound(newSound);
			setPlaying(true);
			newSound.setOnPlaybackStatusUpdate((status) => {
				if (status.isLoaded && status.didJustFinish) {
					setPlaying(false);
				}
			});
		} catch (error) {
			console.error("Błąd ładowania audio:", error);
			setPlaying(false);
		}
	}

	async function stopAndUnload() {
		if (sound) {
			await sound.stopAsync();
			await sound.unloadAsync();
			setSound(null);
		}
	}

	useEffect(() => {
		return () => {
			if (sound) {
				sound.unloadAsync();
			}
		};
	}, [sound]);

	return null;
};
