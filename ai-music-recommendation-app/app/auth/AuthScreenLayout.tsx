import type { themes } from "@/constants/themes";
import { useStyles } from "@/hooks/useStyles";
import { useAppTheme } from "@/store/ThemeContext";
import { StatusBar } from "expo-status-bar";
import type React from "react";
import {
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	StyleSheet,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css";

const stylesFactory = (theme: (typeof themes)["vintage"]) =>
	StyleSheet.create({
		safeArea: {
			flex: 1,
			backgroundColor: theme.background,
		},
		keyboardView: {
			flex: 1,
		},
		scrollContent: {
			flexGrow: 1,
			padding: 24,
			justifyContent: "center",
		},
		childrenContainer: {
			gap: 16,
		},
	});

function AuthScreenLayout({ children }: { children: React.ReactNode }) {
	const { themeName } = useAppTheme();
	const styles = useStyles(stylesFactory);

	return (
		<SafeAreaView style={styles.safeArea}>
			<StatusBar style={themeName === "vintage" ? "light" : "auto"} />

			<KeyboardAvoidingView
				style={styles.keyboardView}
				behavior={Platform.OS === "ios" ? "padding" : "height"}
			>
				<ScrollView
					contentContainerStyle={styles.scrollContent}
					keyboardShouldPersistTaps="handled"
					showsVerticalScrollIndicator={false}
				>
					<View style={styles.childrenContainer}>{children}</View>
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}

export default AuthScreenLayout;
