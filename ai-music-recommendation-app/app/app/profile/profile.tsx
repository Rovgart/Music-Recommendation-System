import { router } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";

export default function Profile() {
	return (
		<View className="flex-1 bg-background px-6 pt-8 gap-10">
			{/* Header */}
			<View className="items-center gap-4">
				<View
					className="w-28 h-28 rounded-full border-2 border-primary/60"
					style={{
						shadowColor: "#C2410C",
						shadowOpacity: 0.4,
						shadowRadius: 16,
						shadowOffset: { width: 0, height: 0 },
					}}
				>
					<Image
						source={{
							uri: "https://i.pravatar.cc/300",
						}}
						className="w-full h-full rounded-full"
					/>
				</View>

				<View className="items-center">
					<Text className="text-text text-xl font-semibold tracking-widest">
						USERNAME
					</Text>
					<Text className="text-primary text-xs tracking-widest mt-1">
						PREMIUM USER
					</Text>
				</View>
			</View>

			{/* Stats */}
			<View className="flex-row justify-between">
				<Stat label="PLAYLISTS" value="12" />
				<Stat label="LIKED" value="248" />
				<Stat label="HOURS" value="1.2K" />
			</View>

			{/* Actions */}
			<View className="gap-4">
				<ProfileAction
					label="Edit profile"
					onPress={() => router.push("/profile/edit")}
				/>

				<ProfileAction
					label="Audio preferences"
					onPress={() => router.push("/settings")}
				/>
			</View>

			{/* Logout */}
			<View className="mt-auto pb-8">
				<Pressable
					className="px-4 py-4 rounded-xl border border-secondary/40 bg-secondary/10"
					onPress={() => console.log("logout")}
					style={({ pressed }) => ({
						transform: [{ scale: pressed ? 0.97 : 1 }],
					})}
				>
					<Text className="text-secondary text-center font-semibold tracking-widest">
						LOG OUT
					</Text>
				</Pressable>
			</View>
		</View>
	);
}

function Stat({ label, value }: { label: string; value: string }) {
	return (
		<View className="items-center gap-1">
			<Text className="text-text text-lg font-semibold">{value}</Text>
			<Text className="text-primary text-xs tracking-widest">{label}</Text>
		</View>
	);
}

function ProfileAction({
	label,
	onPress,
}: {
	label: string;
	onPress: () => void;
}) {
	return (
		<Pressable
			onPress={onPress}
			className="px-4 py-4 rounded-xl border border-primary/30 bg-primary/5"
			style={({ pressed }) => ({
				transform: [{ scale: pressed ? 0.98 : 1 }],
				shadowColor: "#C2410C",
				shadowOpacity: pressed ? 0.35 : 0.2,
				shadowRadius: pressed ? 10 : 6,
				shadowOffset: { width: 0, height: 0 },
			})}
		>
			<Text className="text-text font-medium tracking-wide">{label}</Text>
		</Pressable>
	);
}
