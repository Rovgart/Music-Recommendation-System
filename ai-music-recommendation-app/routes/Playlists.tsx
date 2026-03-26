import { usePlaylists } from "@/hooks/usePlaylists";
import { useAppTheme } from "@/store/ThemeContext"; // Importujemy motyw
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import PlaylistItem from "../components/playlists/PlaylistItem";

type Playlist = {
	id: string;
	title: string;
	cover: string;
	description?: string;
	songs?: any[];
};

type Props = {
	onPress?: (playlist: Playlist) => void;
};

export default function Playlists() {
	const { theme } = useAppTheme(); // Pobieramy aktywny motyw
	const { playlists, isLoading, isError } = usePlaylists();

	if (isLoading) {
		return (
			<View
				style={{ backgroundColor: theme.background }}
				className="flex-1 justify-center items-center"
			>
				<ActivityIndicator size="large" color={theme.primary} />
			</View>
		);
	}

	if (isError) {
		return (
			<View
				style={{ backgroundColor: theme.background }}
				className="flex-1 justify-center items-center p-6"
			>
				<Text className="text-red-500 text-center font-medium">
					Failed to load your library.{"\n"}Check your connection.
				</Text>
			</View>
		);
	}

	return (
		<View style={{ backgroundColor: theme.background }} className="flex-1">
			<View
				style={{ borderBottomColor: `${theme.primary}33` }}
				className="px-6 pt-12 pb-4 border-b"
			>
				<Text
					style={{ color: theme.text }}
					className="text-2xl font-bold tracking-[0.2em] uppercase"
				>
					Your library
				</Text>
				<Text
					style={{ color: theme.primary }}
					className="text-[10px] font-bold opacity-60"
				>
					{playlists?.length || 0} SAVED VIBES
				</Text>
			</View>

			<ScrollView
				contentContainerStyle={{ padding: 24, gap: 16 }}
				showsVerticalScrollIndicator={false}
			>
				{playlists && playlists.length > 0 ? (
					playlists.map((playlist) => (
						<PlaylistItem
							key={playlist.id}
							playlist={{
								...playlist,
								// Fallback: jeśli brak okładki playlisty, użyj okładki pierwszego utworu
								cover:
									playlist.cover ||
									playlist.songs?.[0]?.cover ||
									playlist.songs?.[0]?.album_cover,
							}}
						/>
					))
				) : (
					<View className="mt-20 items-center opacity-40">
						<View
							style={{ backgroundColor: `${theme.primary}10` }}
							className="w-20 h-20 rounded-full items-center justify-center mb-4"
						>
							<Text style={{ fontSize: 40 }}>🎧</Text>
						</View>
						<Text
							style={{ color: theme.text }}
							className="text-center italic leading-6"
						>
							Your library is empty.{"\n"}
							<Text
								style={{ color: theme.primary }}
								className="font-bold not-italic"
							>
								Create your first vibe in Explore!
							</Text>
						</Text>
					</View>
				)}
			</ScrollView>
		</View>
	);
}
