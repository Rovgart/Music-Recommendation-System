import Login from "@/app/auth/login";
import VerifyEmail from "@/app/auth/verify";
import { useAuthStore } from "@/store/authStore";
import { Stack } from "expo-router";
import { ActivityIndicator } from "react-native";

const NavGuard = ({ children }: { children: React.ReactNode }) => {
	const { user, isInitialized } = useAuthStore();
	if (!isInitialized)
		return (
			<ActivityIndicator
				size="large"
				color="#0000ff"
				style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
			/>
		);
	if (!user) return <Login />; // lub przekierowanie do ekranu logowania
	if (!user.emailVerified) return <VerifyEmail />; // lub przekierowanie do ekranu weryfikacji email
	return <Stack screenOptions={{ headerShown: true }}>{children}</Stack>;
};
export default NavGuard;
