// import { useAuthStore } from "@/store/authStore";
// import { Redirect, Stack } from "expo-router";
// import { ActivityIndicator, View } from "react-native";

// export default function ProtectedLayout() {
// 	const { user, isInitialized, isAuthenticated } = useAuthStore();

// 	if (!isInitialized) {
// 		return (
// 			<View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
// 				<ActivityIndicator size="large" />
// 			</View>
// 		);
// 	}

// 	if (!isAuthenticated || !user) {
// 		return <Redirect href="/auth/login" />;
// 	}

// 	if (!user.emailVerified) {
// 		return <Redirect href="/auth/verify" />;
// 	}

// 	return <Stack screenOptions={{ headerShown: false }} />;
// }
