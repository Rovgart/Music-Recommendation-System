import { Image, Pressable, ScrollView, Text, View } from "react-native";
import playlists from "../../mocks/saved_playlists.json";

type Playlist = {
	id: string;
	title: string;
	cover: string;
	description?: string;
};

type Props = {
	playlists: Playlist[];
	header?: string;
	onPress?: (playlist: Playlist) => void;
};

export default function Playlists({ header = "Playlists" }: Props) {
	return (
		<View className="flex-1 bg-background">
			<View className="px-6 pt-6 pb-4 border-b border-primary/20">
				<Text className="text-text text-2xl font-semibold tracking-widest">
					{header.toUpperCase()}
				</Text>
			</View>
			<ScrollView
				contentContainerStyle={{ padding: 24, gap: 20 }}
				showsVerticalScrollIndicator={false}
			>
				{playlists.saved_playlists.map((playlist) => (
					<Pressable
						key={playlist.id}
						className="
              flex-row
              gap-4
              p-4
              rounded-xl
              border
              border-primary/30
              bg-primary/5
            "
						style={({ pressed }) => ({
							transform: [{ scale: pressed ? 0.98 : 1 }],
							shadowColor: "#C2410C",
							shadowOpacity: pressed ? 0.45 : 0.25,
							shadowRadius: pressed ? 12 : 8,
							shadowOffset: { width: 0, height: 0 },
							elevation: pressed ? 5 : 3,
						})}
					>
						<Image
							source={{ uri: playlist.url }}
							className="w-20 h-20 rounded-lg"
						/>
						<View className="flex-1 justify-center">
							<Text className="text-text text-base font-semibold">
								{playlist.title}
							</Text>

							{playlist.description && (
								<Text className="text-primary text-xs mt-1" numberOfLines={2}>
									{playlist.description}
								</Text>
							)}
						</View>
					</Pressable>
				))}
			</ScrollView>
		</View>
	);
}
