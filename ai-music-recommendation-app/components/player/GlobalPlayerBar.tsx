import { useAudioService } from "@/hooks/useAudioService"; // Zaraz to stworzymy
import { usePlayerStore } from "@/store/usePlayerStore";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Pressable, Text, View } from "react-native";

export default function GlobalPlayerBar() {
	useAudioService();

	const { currentTrack, isPlaying, setPlaying, setCurrentTrack } =
		usePlayerStore();
	if (!currentTrack) return null;

	return (
		<View
			className="absolute bottom-[100px] left-4 right-4 bg-primary h-20 rounded-3xl flex-row items-center px-5 shadow-2xl border border-white/10"
			style={{ elevation: 10 }}
		>
			<View className="flex-1">
				<Text className="text-white font-bold text-base" numberOfLines={1}>
					{currentTrack.title}
				</Text>
				<Text
					className="text-white/60 text-xs uppercase tracking-widest"
					numberOfLines={1}
				>
					{currentTrack.artist}
				</Text>
			</View>
			<View className="flex-row items-center gap-x-4">
				<Pressable
					onPress={() => setPlaying(!isPlaying)}
					className="w-12 h-12 items-center justify-center bg-white/10 rounded-full"
				>
					<AntDesign
						name={isPlaying ? "pause-circle" : "play-circle"}
						size={24}
						color="white"
					/>
				</Pressable>
				<Pressable onPress={() => setCurrentTrack(null)} className="p-1">
					<AntDesign name="close" size={20} color="white" opacity={0.5} />
				</Pressable>
			</View>
		</View>
	);
}
