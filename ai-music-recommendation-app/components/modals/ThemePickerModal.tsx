import { themes } from "@/constants/themes";
import { useModalStore } from "@/store/modalStore";
import { useAppTheme } from "@/store/ThemeContext";
import { AntDesign } from "@expo/vector-icons";
import { Pressable, ScrollView, Text, View } from "react-native";
import CustomModal from "../modal/Modal";

export default function ThemePickerModal() {
	const { theme, themeName, setThemeName } = useAppTheme();
	const { isOpen, modalType, closeModal } = useModalStore();

	const isVisible = isOpen && modalType === "theme-picker-modal";

	return (
		<CustomModal isVisible={isVisible} size="md" onClose={closeModal}>
			<View className="flex-1">
				<Text
					style={{ color: theme.text }}
					className="text-xl font-black mb-6 text-center tracking-tighter uppercase italic"
				>
					Select Experience
				</Text>

				<ScrollView
					showsVerticalScrollIndicator={false}
					contentContainerStyle={{ gap: 12 }}
				>
					{(Object.keys(themes) as (keyof typeof themes)[]).map((key) => (
						<Pressable
							key={key}
							onPress={() => {
								setThemeName(key);
								setTimeout(closeModal, 200);
							}}
							style={{
								backgroundColor:
									themeName === key ? `${theme.primary}15` : `${theme.text}05`,
								borderColor: themeName === key ? theme.primary : "transparent",
							}}
							className="flex-row items-center p-5 rounded-[24px] border"
						>
							<View
								style={{
									backgroundColor: themes[key].primary,
									shadowColor: themes[key].primary,
									shadowOpacity: 0.5,
									shadowRadius: 5,
									elevation: 5,
								}}
								className="w-8 h-8 rounded-full mr-4 border-2 border-white/20"
							/>

							<Text
								style={{
									color: theme.text,
									fontWeight: themeName === key ? "900" : "500",
								}}
								className="flex-1 text-lg uppercase tracking-tight"
							>
								{themes[key].label}
							</Text>

							{themeName === key && (
								<AntDesign
									name="check-circle"
									size={22}
									color={theme.primary}
								/>
							)}
						</Pressable>
					))}
				</ScrollView>
			</View>
		</CustomModal>
	);
}
