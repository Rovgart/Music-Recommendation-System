import type { themes } from "@/constants/themes";
import { useAuthMutations } from "@/hooks/useAuthMutations";
import { useStyles } from "@/hooks/useStyles";
import { type RegisterFormValues, registerSchema } from "@/schemas/auth";
import { useAppTheme } from "@/store/ThemeContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { TextInput } from "react-native-paper";
import Toast from "react-native-toast-message";
import Button from "../buttons/button";

// Fabryka stylów - wszystkie przeliczenia przezroczystości i kolorów są tutaj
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
		footerText: {
			color: theme.text,
		},
		linkText: {
			color: theme.primary,
		},
		errorText: {
			color: "#ef4444", // text-red-500
			fontSize: 12,
			marginTop: 4,
			marginLeft: 4,
		},
	});

export default function RegisterForm() {
	const { registerMutate } = useAuthMutations();
	const { theme } = useAppTheme();
	const styles = useStyles(stylesFactory);
	const router = useRouter();

	const form = useForm<RegisterFormValues>({
		mode: "onBlur", // Optymalizacja: walidacja przy wyjściu z pola
		resolver: zodResolver(registerSchema),
		defaultValues: { email: "", password: "" },
	});

	const onSubmit = async (data: RegisterFormValues) => {
		Toast.show({ type: "info", text1: "Creating account...", autoHide: false });
		registerMutate(data);
	};

	return (
		<View style={styles.container}>
			<Text
				style={styles.title}
				className="text-4xl font-bold text-center tracking-widest uppercase"
			>
				Create Account
			</Text>

			<View className="gap-5">
				<Controller
					control={form.control}
					name="email"
					render={({ field, fieldState }) => (
						<View>
							<TextInput
								mode="outlined"
								label="Email"
								value={field.value}
								onChangeText={field.onChange}
								onBlur={field.onBlur}
								textColor={theme.text}
								outlineColor={styles.inputOutline.borderColor as string}
								activeOutlineColor={theme.primary}
								style={styles.inputBackground}
								error={!!fieldState.error}
							/>
							{fieldState.error && (
								<Text style={styles.errorText}>{fieldState.error.message}</Text>
							)}
						</View>
					)}
				/>

				<Controller
					control={form.control}
					name="password"
					render={({ field, fieldState }) => (
						<View>
							<TextInput
								mode="outlined"
								label="Password"
								secureTextEntry
								value={field.value}
								onChangeText={field.onChange}
								onBlur={field.onBlur}
								textColor={theme.text}
								outlineColor={styles.inputOutline.borderColor as string}
								activeOutlineColor={theme.primary}
								style={styles.inputBackground}
								error={!!fieldState.error}
							/>
							{fieldState.error && (
								<Text style={styles.errorText}>{fieldState.error.message}</Text>
							)}
						</View>
					)}
				/>

				<View className="gap-4 mt-6">
					<Button onPress={form.handleSubmit(onSubmit)} title="Sign Up" />
				</View>

				<View className="flex flex-row justify-center items-center gap-2 mt-10">
					<Text style={[styles.footerText, { opacity: 0.6 }]}>
						Already have an account?
					</Text>
					<Pressable onPress={() => router.push("/auth/login")}>
						<Text
							style={[styles.linkText, { fontWeight: "bold" }]}
							className="uppercase tracking-tighter"
						>
							Sign In
						</Text>
					</Pressable>
				</View>
			</View>
		</View>
	);
}
