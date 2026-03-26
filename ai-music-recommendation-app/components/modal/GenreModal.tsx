import { useModalStore } from "@/store/modalStore";
import { useMoodStore } from "@/store/moodStore";
import CategoryMoodStep from "../steps/CategoryStep";
import MoodStep from "../steps/MoodStep";
import Modal from "./Modal";

function GenreModal() {
	const { closeModal } = useModalStore();
	const { step } = useMoodStore();

	return (
		<Modal size="full" isVisible={true} onClose={closeModal}>
			{step === "select-category" && <CategoryMoodStep />}
			{step === "select-mood" && <MoodStep />}
		</Modal>
	);
}

export default GenreModal;
