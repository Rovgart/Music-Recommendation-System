import { usePlaylists } from "@/hooks/usePlaylists";
import {
	type PlaylistSaveSchemaValue,
	playlistSaveSchema,
} from "@/schemas/playlists";
import { useModalStore } from "@/store/modalStore";
import { useAppTheme } from "@/store/ThemeContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { TextInput } from "react-native-paper";
import CustomModal from "../modal/Modal";

function SavePlaylistModal() {
	const { theme } = useAppTheme();
	const { closeModal, isOpen } = useModalStore();
	const { savePlaylist, isSavingPlaylist, draft } = usePlaylists();
	const { control, handleSubmit } = useForm<PlaylistSaveSchemaValue>({
		resolver: zodResolver(playlistSaveSchema),
	});

	const handleSave = async (data: PlaylistSaveSchemaValue) => {
		if (!draft?.playlist || !draft.vibeScores) {
			console.error("No playlist to save");
			return;
		}
		await savePlaylist({
			songs: draft.playlist,
			title: data.playlistName,
			originalPrompt: "",
			vibeScores: draft?.vibeScores,
		});
		closeModal();
	};

	return (
		<CustomModal isVisible={isOpen} size="sm" onClose={closeModal}>
			<Text style={{ color: theme.text }}>Enter playlist name</Text>
			<View>
				{!isSavingPlaylist ? (
					<>
						<Controller
							control={control}
							name="playlistName"
							render={({ field, fieldState }) => {
								return (
									<View>
										<TextInput
											mode="outlined"
											label="Playlist name"
											value={field.value}
											onChangeText={field.onChange}
											onBlur={field.onBlur}
											textColor={theme.text}
											outlineColor={`${theme.primary}44`}
											activeOutlineColor={theme.primary}
											style={{
												backgroundColor: `${theme.primary}05`,
											}}
											error={!!fieldState.error}
										/>
										{fieldState.error && (
											<Text className="text-red-500 text-xs mt-1 ml-1">
												{fieldState.error.message}
											</Text>
										)}
									</View>
								);
							}}
						/>
						<Pressable>
							<Text
								style={{ color: theme.primary }}
								className="font-bold uppercase tracking-tighter"
								onPress={handleSubmit(handleSave)}
							>
								Save
							</Text>
						</Pressable>
					</>
				) : (
					<ActivityIndicator size="large" color={theme.primary} />
				)}
			</View>
		</CustomModal>
	);
}

export default SavePlaylistModal;
