import { useAppTheme } from "@/store/ThemeContext";
import type { User } from "firebase/auth";
import { Text, View } from "react-native";

type Props = {
	user: User;
};
function UserInfo({ user }: Props) {
	const userName = user?.email ? user.email.split("@")[0] : "User";
	const userInitial = userName.charAt(0).toUpperCase();
	const { theme } = useAppTheme();
	return (
		<View className="items-center gap-6">
			<View
				className="w-32 h-32 rounded-full border-4 items-center justify-center"
				style={{
					borderColor: `${theme.primary}40`,
					shadowColor: theme.primary,
					shadowOpacity: 0.5,
					shadowRadius: 20,
					elevation: 20,
					backgroundColor: theme.card,
				}}
			>
				<Text
					style={{ color: theme.primary }}
					className="text-5xl font-black italic"
				>
					{userInitial}
				</Text>

				<View
					style={{
						backgroundColor: theme.primary,
						borderColor: theme.background,
					}}
					className="absolute bottom-1 right-1 w-7 h-7 rounded-full border-4"
				/>
			</View>

			<View className="items-center">
				<Text
					style={{ color: theme.text }}
					className="text-3xl font-black uppercase tracking-tighter"
				>
					{userName}
				</Text>
				<View
					style={{
						backgroundColor: `${theme.primary}20`,
						borderColor: `${theme.primary}40`,
					}}
					className="px-4 py-1 rounded-full mt-2 border"
				>
					<Text
						style={{ color: theme.primary }}
						className="text-[10px] font-black tracking-[0.2em]"
					>
						PREMIUM DISCOVERER
					</Text>
				</View>
			</View>
		</View>
	);
}

export default UserInfo;
