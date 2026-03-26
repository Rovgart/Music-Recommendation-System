import { resendVerificationEmail } from "@/api/api";
import Button from "@/components/buttons/button";
import type { themes } from "@/constants/themes";
import { auth } from "@/firebase";
import { useStyles } from "@/hooks/useStyles";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

const stylesFactory = (theme: (typeof themes)["vintage"]) =>
	StyleSheet.create({
		container: {
			flex: 1,
			justifyContent: "center",
			backgroundColor: theme.background,
		},
		content: {
			justifyContent: "center",
			alignItems: "center",
			paddingHorizontal: 24,
		},
		icon: {
			fontSize: 50,
			marginBottom: 16,
		},
		title: {
			color: theme.text,
			fontSize: 24,
			fontWeight: "900",
			textAlign: "center",
			marginBottom: 8,
		},
		description: {
			color: theme.text,
			opacity: 0.7,
			fontSize: 16,
			textAlign: "center",
			marginBottom: 32,
		},
		buttonWrapper: {
			marginTop: 20,
		},
	});

function VerifyEmail() {
	const styles = useStyles(stylesFactory);

	useEffect(() => {
		const user = auth.currentUser;
		const interval = setInterval(async () => {
			if (!user) return;
			await user.reload();
			await user.getIdToken(true);
			if (user.emailVerified) {
				clearInterval(interval);
				// Tutaj warto dodać router.replace('/home') lub podobną logikę
			}
		}, 3000);

		return () => clearInterval(interval);
	}, []);

	return (
		<View style={styles.container}>
			<View style={styles.content}>
				<Text style={styles.icon}>📩</Text>

				<Text style={styles.title}>Check your e-mail</Text>

				<Text style={styles.description}>
					We have sent a link on your e-mail. Please click it to verify your
					credentials
				</Text>

				<View style={styles.buttonWrapper}>
					<Button
						onPress={() => resendVerificationEmail()}
						title="Resend verification E-Mail"
					/>
				</View>
			</View>
		</View>
	);
}

export default VerifyEmail;
