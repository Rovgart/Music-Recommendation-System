import { create } from "zustand";

type ModalTypeT = "mood-modal" | null;
export interface ModalDataI {
	modalHeader: Element;
	modalBody: Element;
	modalFooter: Element;
}
interface ModalStoreI {
	modalType: ModalTypeT;
	openModal: (modalType: ModalTypeT, data?: ModalDataI) => void;
	closeModal: () => void;
	isOpen: boolean;

	modalData: ModalDataI | null;
}
export const useModalStore = create<ModalStoreI>((set) => ({
	modalType: null,
	openModal: (modalType, modalData) =>
		set(() => ({ isOpen: true, modalType: modalType, modalData: modalData })),
	closeModal: () =>
		set(() => ({ isOpen: false, modalType: null, modalData: null })),
	isOpen: false,
	modalData: null,
}));
