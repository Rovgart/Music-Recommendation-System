import clsx from "clsx";
import { Text, View } from "react-native";

type BadgeProps = {
	variant?:
		| "primary"
		| "secondary"
		| "accent"
		| "success"
		| "warning"
		| "danger"
		| "info";
	children: React.ReactNode;
	size?: "sm" | "md" | "lg";
	icon?: string;
};

function Badge({
	variant = "primary",
	children,
	size = "md",
	icon,
}: BadgeProps) {
	const sizeClasses = {
		sm: "px-2 py-0.5",
		md: "px-3 py-1",
		lg: "px-4 py-1.5",
	};

	const textSizes = {
		sm: "text-xs",
		md: "text-sm",
		lg: "text-base",
	};

	const variantClasses = {
		primary: "bg-blue-700/20 border-blue-700 text-blue-900",
		secondary: "bg-slate-600/20 border-slate-600 text-slate-900",
		accent: "bg-purple-600/20 border-purple-600 text-purple-900",
		success: "bg-teal-600/20 border-teal-600 text-teal-900",
		warning: "bg-orange-500/20 border-orange-600 text-orange-950",
		danger: "bg-[#d81b60] border-2 border-[#880e4f] text-white",
		info: "bg-cyan-600/20 border-cyan-600 text-cyan-950",
	};

	const textColors = {
		primary: "text-orange-300",
		secondary: "text-yellow-300",
		accent: "text-yellow-200",
		success: "text-green-300",
		warning: "text-yellow-300",
		danger: "text-red-300",
		info: "text-sky-300",
	};

	return (
		<View
			className={clsx(
				"rounded-full border self-start",
				icon ? "flex-row items-center gap-1.5" : "",
				sizeClasses[size],
				variantClasses[variant],
			)}
		>
			{icon && <Text className={textSizes[size]}>{icon}</Text>}
			<Text
				className={clsx(
					"font-semibold text-center",
					textSizes[size],
					textColors[variant],
				)}
			>
				{children}
			</Text>
		</View>
	);
}

export default Badge;
