import { useAppTheme } from "@/store/ThemeContext";
import { type RelativePathString, router } from "expo-router";
import { useState } from "react";
import { Pressable, Text } from "react-native";

type Props = {
	title: string;
	onPress?: () => void;
	href?: RelativePathString;
	variant?: "primary" | "secondary" | "accent";
	disabled?: boolean;
};

function Button({
	title,
	onPress,
	href,
	variant = "primary",
	disabled,
}: Props) {
	const { theme } = useAppTheme();
	const [isPressed, setIsPressed] = useState(false);

	const handlePress = () => {
		if (disabled) return;
		if (href) router.push(href);
		else onPress?.();
	};

	const getVariantStyles = () => {
		switch (variant) {
			case "secondary":
				// Styl Outline/Ghost - przezroczyste tło, wyraźna ramka
				return {
					bg: "transparent",
					text: theme.text,
					border: theme.text,
					opacity: 1,
				};
			case "accent":
				// Styl Solid Accent - mocny kolor, czarny tekst dla czytelności
				return {
					bg: theme.primary, // Używamy primary lub dedykowanego accent
					text: "#000000",
					border: "transparent",
					opacity: 1,
				};
			case "primary":
			default:
				// Główny przycisk - pełny kolor motywu z bardzo ciemnym tekstem
				return {
					bg: theme.primary,
					text: "#000000", // Zawsze czarny/bardzo ciemny na jasnym primary
					border: "transparent",
					opacity: 1,
				};
		}
	};

	const styles = getVariantStyles();

	return (
		<Pressable
			disabled={disabled}
			onPress={handlePress}
			onPressIn={() => setIsPressed(true)}
			onPressOut={() => setIsPressed(false)}
			style={{
				backgroundColor: styles.bg,
				borderColor:
					styles.border === "transparent"
						? "transparent"
						: `${styles.border}40`,
				borderWidth: variant === "secondary" ? 2 : 0,
				shadowColor: variant === "secondary" ? "transparent" : theme.primary,
				transform: [{ scale: isPressed && !disabled ? 0.96 : 1 }],
				opacity: disabled ? 0.4 : isPressed ? 0.8 : 1,
				// Podbicie cienia dla trybów ciemnych
				elevation: variant === "secondary" ? 0 : 8,
				shadowOpacity: 0.5,
				shadowRadius: 15,
				shadowOffset: { width: 0, height: 6 },
			}}
			className="px-8 py-4 rounded-2xl items-center justify-center shadow-2xl"
		>
			<Text
				style={{ color: styles.text }}
				className="font-black tracking-[0.15em] uppercase text-[13px]"
			>
				{title}
			</Text>
		</Pressable>
	);
}
export default Button;
