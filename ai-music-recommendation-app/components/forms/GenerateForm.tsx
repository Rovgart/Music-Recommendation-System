import { usePlaylists } from "@/hooks/usePlaylists";
import {
	type GenerateFormValues,
	generateFormSchema,
} from "@/schemas/generate";
import { useModalStore } from "@/store/modalStore";
import { useAppTheme } from "@/store/ThemeContext";
import type { RecommendedSong } from "@/types";
import AntDesign from "@expo/vector-icons/AntDesign";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
	ActivityIndicator,
	ScrollView,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { TextInput } from "react-native-paper";
import SongItem from "../songs/SongItem";

export default function GenerateForm() {
	const { openModal, setModalData } = useModalStore();
	const { theme } = useAppTheme();

	const {
		isGeneratedSuccessfully,
		generatePlaylist,
		isGenerating,
		isGeneratedError,
		draft,
	} = usePlaylists();
	const handleOpenVibeAnalysisModal = () => {
		if (draft?.vibeScores) {
			openModal("vibe-analysis-modal");
		}
	};
	const handleOpenSavePlaylistModal = () => {
		if (draft?.playlist) {
			openModal("save-playlist-modal");
		}
	};
	const [isSaved, setIsSaved] = useState(false);

	const { control, handleSubmit, reset } = useForm<GenerateFormValues>({
		resolver: zodResolver(generateFormSchema),
	});

	const handleSub = async (data: GenerateFormValues) => {
		setIsSaved(false);
		generatePlaylist(data.prompt);
		reset();
	};

	return (
		<View className="flex flex-1 gap-4 p-4">
			<Controller
				control={control}
				name="prompt"
				defaultValue=""
				render={({ field: { onChange, onBlur, value }, fieldState }) => (
					<View>
						<TextInput
							mode="flat"
							placeholder="Describe your vibe..."
							placeholderTextColor={`${theme.text}55`}
							textColor={theme.text}
							style={{ backgroundColor: `${theme.primary}10` }}
							underlineColor={theme.primary}
							activeUnderlineColor={theme.primary}
							value={value}
							onChangeText={onChange}
							onBlur={onBlur}
						/>
						{fieldState.error && (
							<Text className="text-red-500 text-center mt-2">
								{fieldState.error.message}
							</Text>
						)}
					</View>
				)}
			/>

			<TouchableOpacity
				onPress={handleSubmit(handleSub)}
				style={{ backgroundColor: theme.primary }}
				className="p-4 rounded-2xl items-center"
			>
				<Text
					style={{ color: theme.background }}
					className="font-bold uppercase tracking-widest"
				>
					Generate
				</Text>
			</TouchableOpacity>
			<View className="flex flex-1 mt-6">
				{isGenerating && (
					<View className="flex-1 justify-center items-center">
						<ActivityIndicator size="large" color={theme.primary} />
						<Text
							style={{ color: theme.text }}
							className="mt-4 font-medium italic opacity-70 text-center"
						>
							AI is thinking about your vibe...
						</Text>
					</View>
				)}
				{!isGenerating && isGeneratedError && (
					<View
						className="flex-1 justify-center items-center p-8 rounded-[32px] border border-red-500/20"
						style={{ backgroundColor: "#ef444410" }}
					>
						<AntDesign name="exclamation-circle" size={40} color="#ef4444" />
						<Text
							style={{ color: "#ef4444" }}
							className="mt-4 font-bold text-lg text-center"
						>
							Generation Failed
						</Text>
						<Text
							style={{ color: theme.text }}
							className="text-center opacity-60 mt-2 px-4"
						>
							Something went wrong with the AI engine. Please try again.
						</Text>
					</View>
				)}
				{!isGenerating && !isGeneratedError && !draft?.playlist && (
					<View className="flex-1 justify-center items-center opacity-20">
						<AntDesign name="sound" size={64} color={theme.text} />
						<Text
							style={{ color: theme.text }}
							className="mt-6 text-center text-lg font-medium"
						>
							Describe your vibe to{"\n"}start the magic
						</Text>
					</View>
				)}
				{!isGenerating &&
					!isGeneratedError &&
					isGeneratedSuccessfully &&
					draft?.playlist.length > 0 && (
						<ScrollView showsVerticalScrollIndicator={false} className="flex-1">
							<View className="flex-row justify-between items-center mb-6">
								<View className="flex-row items-center">
									<Text
										style={{ color: theme.text }}
										className="text-2xl font-black uppercase tracking-tighter"
									>
										Result
									</Text>
									{draft?.vibeScores && (
										<TouchableOpacity
											onPress={handleOpenVibeAnalysisModal}
											className="ml-3 p-2 rounded-full bg-white/10"
										>
											<Text style={{ color: theme.text }}>Preview</Text>
										</TouchableOpacity>
									)}
								</View>

								<TouchableOpacity
									onPress={handleOpenSavePlaylistModal}
									style={{
										backgroundColor: isSaved
											? "#1DB95420"
											: `${theme.primary}20`,
									}}
									className="flex-row items-center px-4 py-2 rounded-full border border-white/5"
								>
									<Text style={{ color: theme.text }}>Save all</Text>
								</TouchableOpacity>
							</View>
							{draft?.playlist.map((song: RecommendedSong, index: number) => (
								<SongItem key={song.id || index} {...song} />
							))}
						</ScrollView>
					)}
			</View>
		</View>
	);
}
