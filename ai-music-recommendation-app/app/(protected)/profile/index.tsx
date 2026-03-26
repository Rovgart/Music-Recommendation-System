import Analytics from "@/components/stats/analytics";
import PlaylistCounter from "@/components/stats/PlaylistCounter";
import UserInfo from "@/components/user/UserInfo";
import { useAuthMutations } from "@/hooks/useAuthMutations";
import { usePlaylists } from "@/hooks/usePlaylists";
import { useVibeAnalytics } from "@/hooks/useVibeAnalytics";
import { useAuthStore } from "@/store/authStore";
import { useAppTheme } from "@/store/ThemeContext";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

export default function Profile() {
	const vibeStats = useVibeAnalytics();
	const { logoutMutate } = useAuthMutations();
	const { playlistCount } = usePlaylists();
	const { isInitialized, isAuthenticated, user } = useAuthStore();
	const { theme } = useAppTheme();
	useEffect(() => {
		if (!isInitialized && !isAuthenticated) {
			router.push("/auth/login");
		}
	}, [isAuthenticated, isInitialized]);
	if (!user || !playlistCount || !vibeStats) {
		return;
	}

	return (
		<ScrollView
			style={{ backgroundColor: theme.background }}
			className="flex-1 px-6 pt-12"
			contentContainerStyle={{ gap: 40, paddingBottom: 100 }}
		>
			<UserInfo user={user} />
			{/* Stats - Tylko licznik playlist */}
			<PlaylistCounter playlistCount={playlistCount} theme={theme} />
			<Analytics vibeStats={vibeStats} theme={theme} />
			{/* Actions */}
			<View className="gap-3">
				<Text
					style={{ color: theme.primary }}
					className="text-[10px] font-black tracking-[0.2em] mb-2 opacity-60 ml-2"
				>
					ACCOUNT SETTINGS
				</Text>

				<ProfileAction
					label="Edit preferences"
					onPress={() => router.push("/profile/edit")}
				/>
			</View>

			<Pressable
				onPress={() => logoutMutate()}
				style={({ pressed }) => ({
					backgroundColor: pressed ? "#ef444415" : "transparent",
					borderColor: "#ef444430",
					transform: [{ scale: pressed ? 0.98 : 1 }],
				})}
				className="mt-4 px-4 py-5 rounded-[24px] border-2 border-dashed"
			>
				<Text className="text-red-500 text-center font-black tracking-[0.3em] text-[10px] uppercase">
					Logout
				</Text>
			</Pressable>
		</ScrollView>
	);
}

function ProfileAction({
	label,
	onPress,
}: {
	label: string;
	onPress: () => void;
}) {
	const { theme } = useAppTheme();
	return (
		<Pressable
			onPress={onPress}
			style={({ pressed }) => ({
				backgroundColor: theme.card,
				borderColor: pressed ? theme.primary : `${theme.primary}15`,
				transform: [{ scale: pressed ? 0.98 : 1 }],
			})}
			className="flex-row justify-between items-center px-6 py-5 rounded-[24px] border"
		>
			<Text
				style={{ color: theme.text }}
				className="font-bold tracking-wide text-sm"
			>
				{label}
			</Text>
			<AntDesign name="right" size={16} color={theme.primary} />
		</Pressable>
	);
}
