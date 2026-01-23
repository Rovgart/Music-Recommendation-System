import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Switch, Text, View } from "react-native";

export default function Settings() {
	const [highQuality, setHighQuality] = useState(true);
	const [offlineMode, setOfflineMode] = useState(false);

	return (
		<ScrollView
			className="flex-1 bg-background"
			contentContainerStyle={{ padding: 24, gap: 32 }}
			showsVerticalScrollIndicator={false}
		>
			{/* Header */}
			<View className="pb-4 border-b border-primary/20">
				<Text className="text-text text-2xl font-semibold tracking-widest">
					SETTINGS
				</Text>
			</View>

			{/* Account */}
			<View className="gap-3">
				<Text className="text-primary text-sm tracking-widest">ACCOUNT</Text>

				<SettingItem
					label="Profile"
					onPress={() => router.push("/app/profile/profile")}
				/>
				<SettingItem
					label="Connected services"
					onPress={() => router.push("/app/services/services")}
				/>
			</View>

			{/* Playback */}
			<View className="gap-3">
				<Text className="text-primary text-sm tracking-widest">PLAYBACK</Text>

				<SettingSwitch
					label="High quality streaming"
					value={highQuality}
					onValueChange={setHighQuality}
				/>

				<SettingSwitch
					label="Offline mode"
					value={offlineMode}
					onValueChange={setOfflineMode}
				/>
			</View>

			{/* Preferences */}
			<View className="gap-3">
				<Text className="text-primary text-sm tracking-widest">
					PREFERENCES
				</Text>

				<SettingItem label="Theme" value="Old Amplifier" />
				<SettingItem label="Notifications" />
			</View>

			{/* About */}
			<View className="gap-3">
				<Text className="text-primary text-sm tracking-widest">ABOUT</Text>

				<SettingItem label="Version" value="1.0.0" />
				<SettingItem label="Licenses" />
				<SettingItem label="Privacy policy" />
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
	return (
		<Pressable
			onPress={onPress}
			className="flex-row justify-between items-center px-4 py-4 rounded-xl border border-primary/30 bg-primary/5"
			style={({ pressed }) => ({
				transform: [{ scale: pressed ? 0.98 : 1 }],
				shadowColor: "#C2410C",
				shadowOpacity: pressed ? 0.4 : 0.25,
				shadowRadius: pressed ? 10 : 6,
				shadowOffset: { width: 0, height: 0 },
				elevation: pressed ? 4 : 2,
			})}
		>
			<Text className="text-text font-medium">{label}</Text>

			{value && <Text className="text-primary text-xs">{value}</Text>}
		</Pressable>
	);
}

type SwitchProps = {
	label: string;
	value: boolean;
	onValueChange: (v: boolean) => void;
};

function SettingSwitch({ label, value, onValueChange }: SwitchProps) {
	return (
		<View className="flex-row justify-between items-center px-4 py-4 rounded-xl border border-primary/30 bg-primary/5">
			<Text className="text-text font-medium">{label}</Text>

			<Switch
				value={value}
				onValueChange={onValueChange}
				thumbColor={value ? "#CA8A04" : "#444"}
				trackColor={{ false: "#222", true: "#C2410C" }}
			/>
		</View>
	);
}
