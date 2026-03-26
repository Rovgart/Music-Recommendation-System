import { useModalStore } from "@/store/modalStore";
import { useAppTheme } from "@/store/ThemeContext"; // Importujemy motyw
import { usePlayerStore } from "@/store/usePlayerStore";
import type { CloudFunctionResponse, RecommendedSong } from "@/types";
import AntDesign from "@expo/vector-icons/AntDesign";
import {
	ActivityIndicator,
	Pressable,
	ScrollView,
	Text,
	View,
} from "react-native";
import Modal from "../modal/Modal";

type QuickGenerateModalProps = {
	selectedVibe: { title: string; prompt: string } | null;
	isGenerating: boolean;
	playlistData: CloudFunctionResponse | undefined;
	isError: boolean;
	onSave: () => void;
};

export default function QuickGenerateModal({
	selectedVibe,
	isGenerating,
	playlistData,
	isError,
	onSave,
}: QuickGenerateModalProps) {
	const { theme } = useAppTheme();
	const { closeModal, isOpen } = useModalStore();
	const { setCurrentTrack } = usePlayerStore();

	return (
		<Modal isVisible={isOpen} size="lg" onClose={closeModal}>
			<View className="flex-1 p-2">
				<View className="items-center mb-6">
					<Text
						style={{ color: theme.text }}
						className="text-2xl font-bold uppercase tracking-tighter"
					>
						{selectedVibe?.title || "AI Generator"}
					</Text>
					<View
						style={{ backgroundColor: theme.primary }}
						className="h-0.5 w-12 mt-1 opacity-50"
					/>
					<Text
						style={{ color: theme.primary }}
						className="text-[10px] uppercase tracking-[0.3em] mt-2 font-bold opacity-60"
					>
						Quick Vibe Session
					</Text>
				</View>

				{isGenerating && (
					<View className="flex-1 items-center justify-center py-10">
						<ActivityIndicator size="large" color={theme.primary} />
						<Text
							style={{ color: theme.text }}
							className="mt-6 text-center font-medium opacity-80 italic"
						>
							Analysing frequencies...{"\n"}
							Crafting your unique {selectedVibe?.title} vibe.
						</Text>
					</View>
				)}
				{isError && (
					<View className="flex-1 items-center justify-center py-10">
						<AntDesign name="exclamation-circle" size={44} color="#ef4444" />
						<Text
							style={{ color: theme.text }}
							className="mt-4 font-bold text-lg"
						>
							Something went wrong
						</Text>
						<Text
							style={{ color: theme.text }}
							className="text-center text-sm px-4 opacity-60 mt-2"
						>
							The AI couldnt reach the groove. Try again later.
						</Text>
					</View>
				)}

				{!isGenerating && playlistData && (
					<View className="flex-1">
						<Text
							style={{ color: theme.text }}
							className="font-bold mb-4 uppercase text-[10px] tracking-widest opacity-50"
						>
							Preview Tracks:
						</Text>
						<ScrollView showsVerticalScrollIndicator={false} className="flex-1">
							{playlistData.playlist?.map(
								(song: RecommendedSong, index: number) => (
									<Pressable
										key={song.id || index}
										onPress={() =>
											setCurrentTrack({
												title: song.title,
												artist: song.artist,
												preview: song.preview,
											})
										}
										style={({ pressed }) => ({
											backgroundColor: pressed
												? `${theme.primary}20`
												: `${theme.primary}08`,
											borderColor: `${theme.primary}15`,
											transform: [{ scale: pressed ? 0.98 : 1 }],
										})}
										className="flex-row items-center p-3 rounded-xl mb-3 border"
									>
										<View
											style={{ backgroundColor: `${theme.primary}20` }}
											className="w-10 h-10 rounded-lg items-center justify-center mr-4"
										></View>
										<View className="flex-1">
											<Text
												style={{ color: theme.text }}
												className="font-bold text-sm"
												numberOfLines={1}
											>
												{song.title}
											</Text>
											<Text
												style={{ color: theme.text }}
												className="text-xs opacity-50"
												numberOfLines={1}
											>
												{song.artist}
											</Text>
										</View>
									</Pressable>
								),
							)}
						</ScrollView>

						{/* Actions */}
						<View className="flex-row gap-3 mt-6">
							<Pressable
								style={{
									backgroundColor: `${theme.text}10`,
									borderColor: `${theme.text}20`,
								}}
								className="flex-1 p-4 rounded-2xl border"
								onPress={closeModal}
							>
								<Text
									style={{ color: theme.text }}
									className="text-center font-bold uppercase text-xs tracking-widest"
								>
									Discard
								</Text>
							</Pressable>
							<Pressable
								style={{
									backgroundColor: theme.primary,
									shadowColor: theme.primary,
								}}
								className="flex-[2] p-4 rounded-2xl shadow-lg"
								onPress={onSave}
							>
								<Text
									style={{ color: theme.background }}
									className="text-center font-black uppercase text-xs tracking-widest"
								>
									Save to Library
								</Text>
							</Pressable>
						</View>
					</View>
				)}
			</View>
		</Modal>
	);
}
