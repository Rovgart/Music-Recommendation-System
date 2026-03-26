import { themes } from "@/constants/themes";
import { useModalStore } from "@/store/modalStore";
import { useAppTheme } from "@/store/ThemeContext";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
export default function Settings() {
	const { openModal } = useModalStore();
	const { theme, themeName } = useAppTheme(); // Używamy motywu

	return (
		<ScrollView
			style={{ backgroundColor: theme.background }} // Dynamiczne tło
			className="flex-1"
			contentContainerStyle={{ padding: 24, gap: 32 }}
			showsVerticalScrollIndicator={false}
		>
			{/* Header */}
			<View
				style={{ borderColor: `${theme.primary}33` }}
				className="pb-4 border-b"
			>
				<Text
					style={{ color: theme.text }}
					className="text-2xl font-semibold tracking-widest"
				>
					SETTINGS
				</Text>
			</View>

			{/* Account */}
			<View className="gap-3">
				<Text
					style={{ color: theme.primary }}
					className="text-sm tracking-widest opacity-80"
				>
					ACCOUNT
				</Text>
				<SettingItem
					label="Profile"
					onPress={() => router.push("/profile/profile")}
				/>
			</View>

			{/* Preferences */}
			<View className="gap-3">
				<Text
					style={{ color: theme.primary }}
					className="text-sm tracking-widest opacity-80"
				>
					PREFERENCES
				</Text>

				{/* Teraz wyświetla aktualną nazwę motywu i otwiera modal */}
				<SettingItem
					label="Theme"
					value={themes[themeName].label}
					onPress={() => openModal("theme-picker-modal")}
				/>
			</View>

			{/* About */}
			<View className="gap-3">
				<Text
					style={{ color: theme.primary }}
					className="text-sm tracking-widest opacity-80"
				>
					ABOUT
				</Text>
				<SettingItem label="Version" value="1.0.0" />
			</View>
		</ScrollView>
	);
}
type ItemProps = {
	label: string;
	value?: string;
	onPress?: () => void;
};

function SettingItem({ label, value, onPress }: ItemProps) {
	const { theme } = useAppTheme();
	return (
		<Pressable
			onPress={onPress}
			style={({ pressed }) => ({
				backgroundColor: `${theme.primary}10`,
				borderColor: `${theme.primary}4D`,
				transform: [{ scale: pressed ? 0.98 : 1 }],
			})}
			className="flex-row justify-between items-center px-4 py-4 rounded-xl border"
		>
			<Text style={{ color: theme.text }} className="font-medium">
				{label}
			</Text>
			{value && (
				<Text
					style={{ color: theme.primary }}
					className="text-xs font-bold uppercase"
				>
					{value}
				</Text>
			)}
		</Pressable>
	);
}
