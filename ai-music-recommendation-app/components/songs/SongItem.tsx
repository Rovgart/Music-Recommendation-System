import { useAppTheme } from "@/store/ThemeContext";
import type { RecommendedSong } from "@/types";
import { Image, Text, TouchableOpacity, View } from "react-native";

function SongItem(song: RecommendedSong) {
	const { theme } = useAppTheme();
	return (
		<View>
			<TouchableOpacity
				className="mb-4 overflow-hidden rounded-3xl border border-white/5 flex-row h-24"
				style={{ backgroundColor: `${theme.primary}08` }}
			>
				<Image source={{ uri: song.cover || "" }} className="w-24 h-full" />
				<View className="p-4 flex-1 justify-center">
					<Text
						style={{ color: theme.text }}
						className="font-bold text-base"
						numberOfLines={1}
					>
						{song.title}
					</Text>
					<Text
						style={{ color: theme.text }}
						className="opacity-50 text-sm"
						numberOfLines={1}
					>
						{song.artist}
					</Text>
					<Text
						style={{ color: theme.text }}
						className="opacity-50 text-sm"
						numberOfLines={1}
					>
						Match score: {song.matchScore}%
					</Text>
				</View>
			</TouchableOpacity>
		</View>
	);
}

export default SongItem;
