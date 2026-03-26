import ModalManager from "@/components/modal/ModalManager";
import "@/global.css";
import { useAuthStore } from "@/store/authStore";
import { ThemeProvider, useAppTheme } from "@/store/ThemeContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native"; // Ważne: import z react-native
import { PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast, {
	BaseToast,
	ErrorToast,
	type ToastConfig,
} from "react-native-toast-message";

const queryClient = new QueryClient();

const ToastWrapper = () => {
	const { theme } = useAppTheme();

	const dynamicToastConfig: ToastConfig = {
		success: (props) => (
			<BaseToast
				{...props}
				style={{
					backgroundColor: theme.card,
					borderLeftColor: "#1DB954", // Standardowy zielony dla sukcesu
					borderLeftWidth: 4,
					borderRadius: 12,
				}}
				text1Style={{ color: theme.text, fontSize: 14, fontWeight: "600" }}
				text2Style={{ color: theme.text, opacity: 0.6, fontSize: 12 }}
			/>
		),
		error: (props) => (
			<ErrorToast
				{...props}
				style={{
					backgroundColor: theme.card,
					borderLeftColor: "#EF4444",
					borderLeftWidth: 4,
					borderRadius: 12,
				}}
				text1Style={{ color: theme.text, fontSize: 14, fontWeight: "600" }}
				text2Style={{ color: theme.text, opacity: 0.6, fontSize: 12 }}
			/>
		),
		info: (props) => (
			<View
				style={{
					backgroundColor: theme.card,
					padding: 16,
					borderRadius: 12,
					borderLeftWidth: 4,
					borderLeftColor: theme.primary, // Tutaj używamy koloru motywu!
					minWidth: "90%",
				}}
			>
				<Text style={{ color: theme.text, fontWeight: "600" }}>
					{props.text1}
				</Text>
				{props.text2 && (
					<Text style={{ color: theme.text, opacity: 0.6, fontSize: 12 }}>
						{props.text2}
					</Text>
				)}
			</View>
		),
	};

	return <Toast config={dynamicToastConfig} />;
};
const AppContent = () => {
	const theme = useAppTheme().theme;
	const { isAuthenticated, initAuthListener, isInitialized } = useAuthStore();
	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	useEffect(() => {
		const unsubscribe = initAuthListener();

		// if (Platform.OS === "ios") {
		// 	RNStatusBar.setBarStyle(
		// 		isDarkBackground ? "light-content" : "dark-content",
		// 		true,
		// 	);
		// }

		return () => {
			if (typeof unsubscribe === "function") {
				unsubscribe();
			}
		};
	}, []);
	// useEffect(() => {
	// 	if (wasAuthenticated.current && !isAuthenticated) {
	// 		queryClient.clear();
	// 	}
	// 	wasAuthenticated.current = isAuthenticated;
	// }, [isAuthenticated]);
	if (!isInitialized) {
		return <ActivityIndicator />;
	}
	// useEffect(() => {
	// 	if (!isInitialized) return; // Czekamy aż Firebase się określi

	// 	const inAuthGroup = segments[0] === "(protected)";

	// 	if (!isAuthenticated && !inAuthGroup) {
	// 		router.replace("/auth/login");
	// 	} else if (isAuthenticated && inAuthGroup) {
	// 		router.replace("/(protected)");
	// 	}
	// }, [isAuthenticated, isInitialized, segments]);
	return (
		<PaperProvider>
			<SafeAreaProvider>
				<StatusBar
					style={theme?.background === "#ffffff" ? "dark" : "light"}
					animated={true}
					translucent
				/>
				<Stack screenOptions={{ headerShown: true }}>
					<Stack.Protected guard={!isAuthenticated}>
						<Stack.Screen name="auth/login"></Stack.Screen>
					</Stack.Protected>
					<Stack.Protected guard={isAuthenticated}>
						<Stack.Screen name="(protected)/index"></Stack.Screen>
					</Stack.Protected>
				</Stack>
				<ModalManager />
				<ToastWrapper />
			</SafeAreaProvider>
		</PaperProvider>
	);
};
export default function RootLayout() {
	return (
		<QueryClientProvider client={queryClient}>
			<ThemeProvider>
				<AppContent />
			</ThemeProvider>
		</QueryClientProvider>
	);
}
