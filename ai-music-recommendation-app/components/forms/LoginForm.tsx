import type { themes } from "@/constants/themes";
import { useAuthMutations } from "@/hooks/useAuthMutations";
import { useStyles } from "@/hooks/useStyles";
import { type LoginFormValues, loginSchema } from "@/schemas/auth";
import { useAppTheme } from "@/store/ThemeContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useForm } from "react-hook-form";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import Button from "../buttons/button";
import Input from "../input/input";

const stylesFactory = (theme: (typeof themes)["vintage"]) =>
	StyleSheet.create({
		container: {
			flex: 1,
			justifyContent: "center",
			padding: 8,
		},
		title: {
			color: theme.text,
			marginBottom: 40,
		},
		inputBackground: {
			backgroundColor: `${theme.primary}05`,
		},
		inputOutline: {
			borderColor: `${theme.primary}44`,
		},
		placeholderColor: {
			color: `${theme.text}66`,
		},
		footerText: {
			color: theme.text,
		},
		linkText: {
			color: theme.primary,
		},
	});

export default function LoginForm() {
	const styles = useStyles(stylesFactory);
	const { theme } = useAppTheme();
	const router = useRouter();
	const { loginMutate } = useAuthMutations();
	const { control, handleSubmit } = useForm<LoginFormValues>({
		mode: "onBlur",
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	});

	const onSubmit = async (data: LoginFormValues) => {
		Toast.show({ type: "info", text1: "Signing in...", autoHide: false });
		loginMutate(data);
	};

	return (
		<View style={styles.container}>
			<Text
				style={styles.title}
				className="text-4xl font-bold text-center tracking-widest uppercase"
			>
				Sign In
			</Text>

			<View className="gap-5">
				<Input
					control={control}
					name="email"
					mode="outlined"
					label="Email"
					textColor={theme.text}
					outlineColor={styles.inputOutline.borderColor as string}
					activeOutlineColor={theme.primary}
					placeholderTextColor={styles.placeholderColor.color as string}
					style={styles.inputBackground}
				/>

				<Input
					control={control}
					name="password"
					mode="outlined"
					label="Password"
					secureTextEntry
					textColor={theme.text}
					outlineColor={styles.inputOutline.borderColor as string}
					activeOutlineColor={theme.primary}
					style={styles.inputBackground}
				/>
			</View>

			<View className="gap-4 mt-6">
				<Button title="Sign in" onPress={handleSubmit(onSubmit)} />
			</View>

			<View className="flex flex-row justify-center items-center gap-2 mt-10">
				<Text style={styles.footerText} className="opacity-60">
					Dont have an account?
				</Text>
				<Pressable onPress={() => router.push("/auth/register")}>
					<Text
						style={styles.linkText}
						className="font-bold uppercase tracking-tighter"
					>
						Sign Up
					</Text>
				</Pressable>
			</View>
		</View>
	);
}
