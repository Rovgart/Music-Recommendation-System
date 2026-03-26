import { useAuthMutations } from "@/hooks/useAuthMutations";
import { useImagePicker } from "@/hooks/useImagePicker";
import { type UpdateProfileValues, updateProfileSchema } from "@/schemas/auth";
import { useAppTheme } from "@/store/ThemeContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { Pressable, Text, TouchableOpacity, View } from "react-native";
import { TextInput } from "react-native-paper";
import UserAvatar from "../avatar/UserAvatar";

function ChangeProfileForm() {
	const { theme } = useAppTheme();
	const { updateProfileMutation, isUpdatingProfile, isUpdatingProfileSuccess } =
		useAuthMutations();
	const handleChangeCredentials = (profileData: UpdateProfileValues) => {
		updateProfileMutation({
			displayName: profileData.displayName,
			photoUrl: image || "",
		});
	};
	const { pickImage, image } = useImagePicker();
	const { handleSubmit, control } = useForm<UpdateProfileValues>({
		resolver: zodResolver(updateProfileSchema),
		defaultValues: { displayName: "", photoUrl: "" },
	});
	return (
		<View className="flex flex-1 gap-4 p-4">
			{isUpdatingProfileSuccess && (
				<View>
					<Text>Updated profile successfully</Text>
					<Pressable
						onPress={() => {
							router.push("/profile");
						}}
					>
						<Text
							style={{ color: theme.primary }}
							className="font-bold uppercase tracking-tighter"
						>
							Go back
						</Text>
					</Pressable>
				</View>
			)}
			{!isUpdatingProfile && !isUpdatingProfileSuccess && (
				<View className="flex flex-1 gap-6 ">
					<Controller
						control={control}
						name="photoUrl"
						render={({ fieldState, field }) => (
							<>
								<UserAvatar img={image} size={80} onPress={pickImage} />
								{fieldState.error && (
									<Text className="text-red-500 text-center mt-2">
										{fieldState.error.message}
									</Text>
								)}
							</>
						)}
					/>
					<Controller
						control={control}
						name="displayName"
						render={({ fieldState, field }) => (
							<>
								<TextInput
									mode="flat"
									placeholder="Enter your username"
									placeholderTextColor={`${theme.text}55`}
									textColor={theme.text}
									style={{ backgroundColor: `${theme.primary}10` }}
									underlineColor={theme.primary}
									activeUnderlineColor={theme.primary}
									value={field.value}
									onChangeText={field.onChange}
									onBlur={field.onBlur}
								/>

								{fieldState.error && (
									<Text className="text-red-500 text-center mt-2">
										{fieldState.error.message}
									</Text>
								)}
							</>
						)}
					/>
					<TouchableOpacity
						onPress={handleSubmit(handleChangeCredentials)}
						style={{ backgroundColor: theme.primary }}
						className="p-4 rounded-2xl items-center"
					>
						<Text
							style={{ color: theme.background }}
							className="font-bold uppercase tracking-widest"
						>
							Generate
						</Text>
					</TouchableOpacity>
				</View>
			)}
		</View>
	);
}

export default ChangeProfileForm;
