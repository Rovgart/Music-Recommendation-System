import { Pressable, View } from "react-native";

type ModalProps = {
	size: "sm" | "md" | "lg" | "full";
	isVisible: boolean;
	onClose: () => void;
	children: React.ReactNode;
};
function Overlay({ onClose }: { onClose: () => void }) {
	return (
		<Pressable
			className="absolute  inset-0 bg-black h-screen w-screen opacity-85  "
			onPress={onClose}
		/>
	);
}
function Modal({ size, onClose, children }: ModalProps) {
	const modalSizes = {
		sm: "w-1/4 h-1/4",
		md: "w-1/2 h-1/2",
		lg: "w-3/4 h-3/4",
		full: "w-screen h-screen",
	};
	return (
		<View className="absolute p-4 flex justify-center items-center z-40">
			<Overlay onClose={onClose} />
			<View className={`${modalSizes[size]} top-[10%]`}>{children}</View>
		</View>
	);
}
export default Modal;
