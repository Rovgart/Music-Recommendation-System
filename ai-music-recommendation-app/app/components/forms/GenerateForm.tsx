import { HuggingFaceService } from "@/api/api";
import {
	type GenerateFormValues,
	generateFormSchema,
} from "@/schemas/generate";
import { useModalStore } from "@/store/modalStore";
import { useMoodStore } from "@/store/moodStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { ActivityIndicator, Text, View } from "react-native";
import { TextInput } from "react-native-paper";
import Badge from "../badge";
import Button from "../buttons/button";
export default function GenerateForm() {
	const hfService = new HuggingFaceService(
		process.env.EXPO_PUBLIC_HUGGINGFACE_API_KEY || "",
	);
	const {
		control,
		handleSubmit,
		formState: { isLoading, isSubmitting },
		reset,
	} = useForm<GenerateFormValues>({
		resolver: zodResolver(generateFormSchema),
	});
	const { openModal } = useModalStore();
	const { setStep, selectedMood } = useMoodStore();
	const handleSub = async (data: GenerateFormValues) => {
		const output = await hfService.classifyText(
			"tabularisai/multilingual-sentiment-analysis",
			data.prompt,
		);
		reset();
		return output;
	};
	const handleOpenGenreModal = () => {
		openModal("mood-modal");
		setStep("select-category");
	};
	if (isSubmitting || isLoading) {
		return (
			<View className="flex flex-1 justify-center items-center p-6">
				<ActivityIndicator size="large" color="#6200ee" />
				<Text className="text-text mt-4">Analyzing your mood...</Text>
			</View>
		);
	}
	return (
		<View className="flex flex-1 gap-4 p-6">
			<Controller
				control={control}
				name="prompt"
				defaultValue=""
				render={({ field: { onChange, onBlur, value }, fieldState }) => (
					<>
						<TextInput
							className="focus:ring-1 "
							value={value}
							onChangeText={onChange}
							onBlur={onBlur}
						/>
						{fieldState.error && (
							<Text className="text-red-500 text-center mt-2">
								{fieldState.error.message}
							</Text>
						)}
					</>
				)}
			/>
			<View className="flex flex-row flex-wrap gap-2 justify-center">
				<Badge variant="success">Feeling good</Badge>
				<Badge variant="danger">I had a bad day</Badge>
				<Badge variant="accent">Give me some music</Badge>
				<Badge variant="primary">Lets roll out the dancefloor</Badge>
			</View>
			<View className="flex flex-row justify-center gap-4 mt-6">
				<Button
					title="Generate"
					variant="accent"
					onPress={handleSubmit(handleSub)}
				/>
				<Button
					title="Select genre"
					variant="primary"
					onPress={handleOpenGenreModal}
				/>
			</View>
			{selectedMood && (
				<View className="flex justify-center items-center">
					<Text className="text-text">Selected mood: {selectedMood}</Text>
				</View>
			)}
		</View>
	);
}
