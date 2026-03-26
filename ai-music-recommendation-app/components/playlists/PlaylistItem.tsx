import { usePlaylists } from "@/hooks/usePlaylists";
import { useAppTheme } from "@/store/ThemeContext";
import AntDesign from "@expo/vector-icons/AntDesign";
import {
	ActivityIndicator,
	Alert,
	Image,
	Pressable,
	Text,
	TouchableOpacity,
	View,
} from "react-native";

type Song = {
	album: string;
	artist: string;
	cover: string;
	genre: string;
	title: string;
	preview: string;
};
type Playlist = {
	id: string;
	playlistName: string;
	url: string;
	description?: string;
	songs: Song[];
};

type PlaylistItemProps = {
	playlist: Playlist;
	onPress?: (playlist: Playlist) => void;
};

export default function PlaylistItem({ playlist, onPress }: PlaylistItemProps) {
	const { theme } = useAppTheme();
	const { removePlaylist, isDeleting } = usePlaylists();

	const handleDelete = () => {
		Alert.alert(
			"Delete Playlist",
			"Are you sure you want to remove this vibe from your library?",
			[
				{ text: "Cancel", style: "cancel" },
				{
					text: "Delete",
					style: "destructive",
					onPress: () => removePlaylist(playlist.id),
				},
			],
		);
	};

	return (
		<View className="relative mb-2">
			<Pressable
				onPress={() => onPress?.(playlist)}
				disabled={isDeleting}
				style={({ pressed }) => ({
					transform: [{ scale: pressed ? 0.98 : 1 }],
					backgroundColor: pressed
						? `${theme.primary}15`
						: `${theme.primary}05`,
					borderColor: `${theme.primary}33`,
					shadowColor: theme.primary,
					shadowOpacity: pressed ? 0.3 : 0.1,
					shadowRadius: 10,
					elevation: 2,
				})}
				className={`flex-row gap-4 p-4 rounded-2xl border items-center ${isDeleting ? "opacity-50" : ""}`}
			>
				<Image
					source={{
						uri:
							playlist.songs?.[0]?.cover || "https://via.placeholder.com/150",
					}}
					className="w-16 h-16 rounded-xl bg-black/20"
				/>

				<View className="flex-1 justify-center">
					<Text
						style={{ color: theme.text }}
						className="text-base font-bold tracking-tight"
					>
						{playlist.playlistName}
					</Text>
					<Text
						style={{ color: theme.primary }}
						className="text-[10px] font-black uppercase opacity-60"
					>
						{playlist.songs?.length || 0} TRACKS • AI GENERATED
					</Text>
				</View>

				<View className="flex-row items-center gap-3">
					{isDeleting ? (
						<ActivityIndicator size="small" color="#ef4444" />
					) : (
						<TouchableOpacity
							onPress={handleDelete}
							hitSlop={15}
							className="p-2"
						>
							<AntDesign name="delete" size={18} color="#ef4444" />
						</TouchableOpacity>
					)}
					<AntDesign name="right" size={14} color={`${theme.text}30`} />
				</View>
			</Pressable>
		</View>
	);
}
