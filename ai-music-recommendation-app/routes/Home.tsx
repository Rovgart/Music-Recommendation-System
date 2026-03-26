import { useAppTheme } from "@/store/ThemeContext";
import { Text, View } from "react-native";
import GenerateForm from "../components/forms/GenerateForm";

export default function Home() {
	const { theme } = useAppTheme();

	return (
		<View
			style={{ backgroundColor: theme.background }}
			className="flex flex-1 p-6 gap-4"
		>
			<Text
				style={{ color: theme.card }}
				className="text-4xl font-bold text-center uppercase tracking-tighter"
			>
				Welcome again
			</Text>

			<Text
				style={{ color: theme.text }}
				className="text-lg text-center font-semibold opacity-70"
			>
				How are you feeling today?
			</Text>

			<GenerateForm />
		</View>
	);
}
