import { Text, View } from "react-native";
import GenerateForm from "../components/forms/GenerateForm";

export default function Home() {
	return (
		<View className="flex flex-1 p-6 gap-4 bg-background">
			<Text className="text-4xl text-primary font-bold text-center">
				Welcome again
			</Text>

			<Text className="text-lg text-center text-secondary font-semibold">
				How are you feeling today ?
			</Text>
			<GenerateForm />
		</View>
	);
}
