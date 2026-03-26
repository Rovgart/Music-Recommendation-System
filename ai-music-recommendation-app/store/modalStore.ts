import { create } from "zustand";

type ModalTypeT =
	| "mood-modal"
	| "quick-generate-modal"
	| "theme-picker-modal"
	| "vibe-analysis-modal"
	| "save-playlist-modal"
	| null;
export interface ModalDataI {
	modalHeader: Element;
	modalBody: Element;
	modalFooter: Element;
}
interface ModalStoreI {
	modalType: ModalTypeT;
	openModal: (modalType: ModalTypeT) => void;
	closeModal: () => void;
	isOpen: boolean;
	modalData: Record<string, unknown> | null;
	setModalData: (data: Record<string, unknown>) => void;
	clear: () => void;
}
export const useModalStore = create<ModalStoreI>((set) => ({
	modalType: null,
	openModal: (modalType) => {
		console.log("Opened modal", modalType);
		set(() => ({ isOpen: true, modalType: modalType }));
	},
	closeModal: () => set(() => ({ modalType: null })),
	isOpen: false,
	modalData: null,
	setModalData: (data) => set({ modalData: data }),
	clear: () => set({ modalData: null }),
}));
