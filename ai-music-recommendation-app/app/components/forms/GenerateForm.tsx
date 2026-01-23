import { useModalStore } from "@/store/modalStore";
import { useMoodStore } from "@/store/moodStore";
import { Controller, useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { TextInput } from "react-native-paper";
import Badge from "../badge";
import Button from "../buttons/button";
export default function GenerateForm() {
	const { control } = useForm();
	const { openModal } = useModalStore();
	const { setStep, selectedMood } = useMoodStore();
	const handleOpenGenreModal = () => {
		openModal("mood-modal");
		setStep("select-category");
	};
	return (
		<View className="flex flex-1 gap-4 p-6">
			<Controller
				control={control}
				name="prompt"
				defaultValue=""
				render={({ field: { onChange, value } }) => (
					<TextInput
						className="focus:ring-1 "
						value={value}
						onChangeText={onChange}
					/>
				)}
			/>
			<View className="flex flex-row flex-wrap gap-2 justify-center">
				<Badge variant="success">Feeling good</Badge>
				<Badge variant="danger">I had a bad day</Badge>
				<Badge variant="accent">Give me some music</Badge>
				<Badge variant="primary">Lets roll out the dancefloor</Badge>
			</View>
			<View className="flex flex-row justify-center gap-4 mt-6">
				<Button title="Generate" variant="accent" onPress={() => {}} />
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
