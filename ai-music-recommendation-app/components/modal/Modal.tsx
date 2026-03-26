import { useAppTheme } from "@/store/ThemeContext"; // Import motywu
import {
	KeyboardAvoidingView,
	Platform,
	Pressable,
	Modal as RNModal,
	View,
} from "react-native";

type ModalProps = {
	size: "sm" | "md" | "lg" | "full";
	isVisible: boolean;
	onClose: () => void;
	children: React.ReactNode;
};

export default function CustomModal({
	size = "md",
	isVisible,
	onClose,
	children,
}: ModalProps) {
	const { theme } = useAppTheme();

	const modalSizes = {
		sm: "h-[30%]",
		md: "h-[55%]",
		lg: "h-[85%]",
		full: "h-full w-full",
	};

	return (
		<RNModal
			visible={isVisible}
			transparent={true}
			animationType="fade"
			onRequestClose={onClose}
			statusBarTranslucent
		>
			<Pressable className="absolute inset-0 bg-black/80" onPress={onClose} />

			<KeyboardAvoidingView
				behavior={Platform.OS === "ios" ? "padding" : "height"}
				className="flex-1 justify-center items-center p-6"
				pointerEvents="box-none"
			>
				<View
					className={`
                        ${modalSizes[size]} 
                        w-full 
                        rounded-[40px] 
                        border
                        overflow-hidden 
                        shadow-2xl
                    `}
					style={{
						backgroundColor: theme.card,
						borderColor: `${theme.primary}30`,
					}}
				>
					<View
						style={{ backgroundColor: theme.primary }}
						className="w-12 h-1 rounded-full self-center mt-4 mb-2 opacity-20"
					/>

					<View className="flex-1 p-4">{children}</View>
				</View>
			</KeyboardAvoidingView>
		</RNModal>
	);
}
