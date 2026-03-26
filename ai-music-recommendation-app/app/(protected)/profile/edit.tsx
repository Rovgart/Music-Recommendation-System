import ChangeProfileForm from "@/components/forms/ChangeCredentialsForm";
import { useAppTheme } from "@/store/ThemeContext";
import AntDesign from "@expo/vector-icons/AntDesign";
import { router } from "expo-router";
import {
	KeyboardAvoidingView,
	Platform,
	Pressable,
	ScrollView,
	Text,
	View,
} from "react-native";

export default function EditProfile() {
	const { theme } = useAppTheme();
	// const { user } = useAuthStore();

	// const [name, setName] = useState(user?.email?.split("@")[0] || "");

	return (
		<KeyboardAvoidingView
			behavior={Platform.OS === "ios" ? "padding" : "height"}
			style={{ backgroundColor: theme.background }}
			className="flex-1"
		>
			<ScrollView className="flex-1 px-6 pt-12">
				<View className="flex-row items-center justify-between mb-12">
					<Pressable
						onPress={() => router.back()}
						style={{ backgroundColor: `${theme.primary}15` }}
						className="w-12 h-12 rounded-2xl items-center justify-center border border-primary/20"
					>
						<AntDesign name="arrowleft" size={24} color={theme.primary} />
					</Pressable>
					<Text
						style={{ color: theme.text }}
						className="text-xl font-black uppercase tracking-widest"
					>
						Preferences
					</Text>
					<View className="w-12" />
				</View>

				<View
					style={{
						backgroundColor: `${theme.primary}10`,
						borderColor: `${theme.primary}20`,
					}}
					className="p-6 rounded-[32px] border-2 border-dashed mb-10 items-center"
				>
					<AntDesign name="info-circle" size={24} color={theme.primary} />
					<Text
						style={{ color: theme.text }}
						className="text-center mt-3 text-sm opacity-60 leading-5"
					>
						Your profile is synced with your Discovery AI account.
					</Text>
				</View>

				<View className="gap-6 border flex-1">
					<ChangeProfileForm />
				</View>
			</ScrollView>
		</KeyboardAvoidingView>
	);
}
