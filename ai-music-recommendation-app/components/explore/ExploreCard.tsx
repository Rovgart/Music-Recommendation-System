import { useAppTheme } from "@/store/ThemeContext";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Pressable, Text, View } from "react-native";

type ExploreCardProps = {
	title: string;
	icon?: string;
	color?: string; // Kolor specyficzny dla gatunku (np. złoty dla Jazzu)
	onPress: () => void;
};

// ... reszta importów bez zmian

export function ExploreCard({ title, icon, color, onPress }: ExploreCardProps) {
	const { theme } = useAppTheme();

	return (
		<Pressable
			onPress={onPress}
			// PRZENOSIMY SZEROKOŚĆ DO CLASSNAME
			className="w-[48%] aspect-square p-5 rounded-[32px] items-center justify-center mb-4 border-2"
			style={({ pressed }) => ({
				transform: [{ scale: pressed ? 0.95 : 1 }],
				backgroundColor: theme.card,
				// Tylko dynamiczne kolory zostają w style
				borderColor: pressed ? color : `${color}30`,
				shadowColor: color,
				shadowOpacity: pressed ? 0.3 : 0.15,
				shadowRadius: 10,
				elevation: 5,
			})}
		>
			<View
				className="w-14 h-14 rounded-2xl items-center justify-center mb-3"
				style={{ backgroundColor: `${color}15` }}
			>
				<AntDesign name={icon as any} size={28} color={color} />
			</View>

			<Text
				style={{ color: theme.text }}
				className="font-black text-center text-[10px] tracking-[0.1em]"
			>
				{title.toUpperCase()}
			</Text>
		</Pressable>
	);
}
