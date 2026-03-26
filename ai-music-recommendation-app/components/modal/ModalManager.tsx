import { usePlaylists } from "@/hooks/usePlaylists";
import { useModalStore } from "@/store/modalStore";
import QuickGenerateModal from "../modals/QuickGenerateModal";
import SavePlaylistModal from "../modals/SavePlaylistModal";
import ThemePickerModal from "../modals/ThemePickerModal";
import VibeAnalysisModal from "../modals/VibeAnalysisModal";
import GenreModal from "./GenreModal";

function ModalManager() {
	const { modalType } = useModalStore();
	const { isGenerating, generatedData, isGeneratedError, savePlaylist } =
		usePlaylists();

	const handleSave = () => {
		if (generatedData?.playlist) {
			savePlaylist({
				songs: generatedData?.playlist,
				title: "My AI Discovery",
				originalPrompt: "AI Vibe",
			});
		}
	};
	// if (!generatedData) return;

	const renderModal = () => {
		switch (modalType) {
			case "mood-modal":
				return <GenreModal />;

			case "theme-picker-modal":
				return <ThemePickerModal />;

			case "quick-generate-modal":
				return (
					<QuickGenerateModal
						selectedVibe={{
							title: generatedData?.playlist
								? "Generation Complete"
								: "AI Vibe",
							prompt: "",
						}}
						isGenerating={isGenerating}
						playlistData={generatedData}
						isError={isGeneratedError}
						onSave={handleSave}
					/>
				);
			case "vibe-analysis-modal":
				return <VibeAnalysisModal />;
			case "save-playlist-modal":
				return <SavePlaylistModal />;
			default:
				return null;
		}
	};
	return renderModal();
}
export default ModalManager;
