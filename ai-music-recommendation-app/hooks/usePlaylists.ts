import {
	deletePlaylist,
	getUserPlaylists,
	handleCreatePlaylist,
	savePlaylistWithValidation,
} from "@/api/api";
import { useAuthStore } from "@/store/authStore";
import { useModalStore } from "@/store/modalStore";
import type { RecommendedSong, VibeScores } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
export const usePlaylists = () => {
	const NOTIFICATION_KEY = ["notifications"];
	const PLAYLISTS_DRAFT_KEY = ["playlistDraft", "playlist"];
	const GENERATED_DATA_KEY = ["generatedData"];
	const queryClient = useQueryClient();
	const user = useAuthStore.getState().user;
	const { data: draft } = useQuery({
		queryFn: () => null,
		queryKey: GENERATED_DATA_KEY,
		initialData: { playlist: [], vibeScores: null },
		staleTime: Infinity,
	});
	const {
		data: playlists,
		isLoading,
		isError,
		refetch,
	} = useQuery({
		queryKey: PLAYLISTS_DRAFT_KEY,
		queryFn: getUserPlaylists,
		enabled: !!user,
	});
	const {
		data: generatedData,
		mutate: generatePlaylist,
		isPending: isGenerating,
		isError: isGeneratedError,
		isSuccess: isGeneratedSuccessfully,
		reset: resetGeneratedPlaylist,
	} = useMutation({
		mutationFn: (mood: string) => handleCreatePlaylist(mood),
		onSuccess: (data) => {
			queryClient.setQueryData(GENERATED_DATA_KEY, {
				playlist: data.playlist,
				vibeScores: data.vibeScores,
			});
			queryClient.invalidateQueries({ queryKey: PLAYLISTS_DRAFT_KEY });
			Toast.show({
				type: "success",
				text1: "Playlist generated successfully",
				text2: "Your new vibe is ready! 🎉",
			});
		},
		onError: (error) => {
			Toast.show({
				type: "error",
				text1: "Failed to generate playlist",
				text2: error.message,
			});
		},
	});
	const {
		mutate: savePlaylist,
		isPending: isSavingPlaylist,
		isError: isSavingError,
		isSuccess: isSavingSuccess,
	} = useMutation({
		mutationFn: (data: {
			songs: RecommendedSong[];
			title: string;
			originalPrompt: string;
			vibeScores: VibeScores;
		}) => savePlaylistWithValidation(data),
		onSuccess: (data) => {
			Toast.show({
				type: "success",
				text1: "Playlist saved successfully",
				text2: `Your playlist "${data.id}" has been saved! 🎉`,
			});
			queryClient.invalidateQueries({ queryKey: PLAYLISTS_DRAFT_KEY });
			queryClient.invalidateQueries({ queryKey: NOTIFICATION_KEY });
			queryClient.setQueryData(GENERATED_DATA_KEY, {
				playlist: [],
				vibeScores: null,
			});
			useModalStore.getState().clear();
			resetGeneratedPlaylist();
		},
		onError: (error) => {
			Toast.show({
				type: "error",
				text1: "Failed to save playlist",
				text2: error.message || "An unexpected error occurred",
			});
			console.error("Save failed:", error);
		},
	});
	const { mutate: removePlaylist, isPending: isDeleting } = useMutation({
		mutationFn: deletePlaylist,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: PLAYLISTS_DRAFT_KEY });
			queryClient.setQueryData(PLAYLISTS_DRAFT_KEY, null);
		},
	});

	return {
		draft,
		playlists,
		playlistCount: playlists?.length,
		isLoading,
		isError,
		refetch,
		generatePlaylist,
		generatedData,
		isGenerating,
		isGeneratedSuccessfully,
		isGeneratedError,
		savePlaylist,
		isSavingPlaylist,
		removePlaylist,
		isDeleting,
		isSavingError,
		isSavingSuccess,
	};
};
