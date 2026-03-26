import { useAppTheme } from "@/store/ThemeContext";
import { Image, Pressable, Text, View } from "react-native";

const SERVICES = [
	{
		id: "spotify",
		name: "Spotify",
		connected: false,
		logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
	},
	{
		id: "apple",
		name: "Apple Music",
		connected: false,
		logo: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Apple_Music_Icon.svg",
	},
	{
		id: "soundcloud",
		name: "SoundCloud",
		connected: false,
		logo: "https://upload.wikimedia.org/wikipedia/commons/3/3e/SoundCloud_logo.svg",
	},
];

export default function Services() {
	const { theme } = useAppTheme();

	return (
		<View
			style={{ backgroundColor: theme.background }}
			className="flex-1 px-6 pt-8"
		>
			{/* Header */}
			<Text
				style={{ color: theme.text }}
				className="text-2xl font-black italic uppercase tracking-tighter mb-8"
			>
				Services
			</Text>

			{/* List */}
			<View className="gap-4">
				{SERVICES.map((service) => (
					<ServiceItem key={service.id} {...service} />
				))}
			</View>
		</View>
	);
}

type ItemProps = {
	name: string;
	logo: string;
	connected: boolean;
};

function ServiceItem({ name, logo, connected }: ItemProps) {
	const { theme } = useAppTheme();

	// Logika kolorów statusu
	const statusColor = connected ? "#1DB954" : theme.primary;

	return (
		<View
			style={{
				backgroundColor: `${theme.primary}05`,
				borderColor: connected ? `${statusColor}40` : `${theme.primary}20`,
			}}
			className="flex-row items-center justify-between px-4 py-5 rounded-[24px] border"
		>
			{/* Left */}
			<View className="flex-row items-center gap-4">
				<View
					style={{
						borderColor: connected ? `${statusColor}50` : `${theme.primary}30`,
						shadowColor: statusColor,
						shadowOpacity: connected ? 0.3 : 0,
						shadowRadius: 10,
						backgroundColor: theme.background,
					}}
					className="w-14 h-14 rounded-full items-center justify-center border shadow-sm"
				>
					<Image
						source={{ uri: logo }}
						className="w-7 h-7"
						resizeMode="contain"
					/>
				</View>

				<View>
					<Text
						style={{ color: theme.text }}
						className="font-bold text-base tracking-tight"
					>
						{name}
					</Text>
					<Text
						style={{ color: statusColor }}
						className="text-[10px] font-black tracking-[2px] uppercase mt-1 opacity-80"
					>
						{connected ? "Connected" : "Not Connected"}
					</Text>
				</View>
			</View>

			{/* Action */}
			<Pressable
				onPress={() => console.log("toggle service")}
				style={({ pressed }) => ({
					backgroundColor: connected ? "transparent" : `${theme.primary}15`,
					borderColor: connected ? `${theme.text}20` : theme.primary,
					transform: [{ scale: pressed ? 0.96 : 1 }],
				})}
				className="px-5 py-2.5 rounded-full border"
			>
				<Text
					style={{ color: connected ? theme.text : theme.primary }}
					className="text-[10px] font-black tracking-widest uppercase"
				>
					{connected ? "Disconnect" : "Connect"}
				</Text>
			</Pressable>
		</View>
	);
}
