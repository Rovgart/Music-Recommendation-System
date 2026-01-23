import { useModalStore } from "@/store/modalStore";
import GenreModal from "./GenreModal";

function ModalManager() {
	const { modalType } = useModalStore();
	const modals = {
		genre: <GenreModal />,
	};
	return <>{modalType === "mood-modal" && modals.genre}</>;
}
export default ModalManager;
