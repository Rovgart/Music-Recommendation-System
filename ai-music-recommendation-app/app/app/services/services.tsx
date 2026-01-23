import { Image, Pressable, Text, View } from "react-native";

const SERVICES = [
	{
		id: "spotify",
		name: "Spotify",
		connected: true,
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
	return (
		<View className="flex-1 bg-background px-6 pt-8 gap-8">
			{/* Header */}
			<Text className="text-text text-2xl font-semibold tracking-widest">
				SERVICES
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
	return (
		<View
			className={`
        flex-row items-center justify-between
        px-4 py-4
        rounded-xl
        border
        ${connected ? "border-accent/40" : "border-primary/30"}
        bg-primary/5
      `}
		>
			{/* Left */}
			<View className="flex-row items-center gap-4">
				<View
					className={`
            w-12 h-12 rounded-full
            items-center justify-center
            border
            ${connected ? "border-accent/50" : "border-primary/40"}
          `}
					style={{
						shadowColor: connected ? "#CA8A04" : "#C2410C",
						shadowOpacity: connected ? 0.45 : 0.25,
						shadowRadius: 10,
						shadowOffset: { width: 0, height: 0 },
					}}
				>
					<Image
						source={{ uri: logo }}
						className="w-6 h-6"
						resizeMode="contain"
					/>
				</View>

				<View>
					<Text className="text-text font-semibold tracking-wide">{name}</Text>
					<Text
						className={`
              text-xs tracking-widest mt-1
              ${connected ? "text-accent" : "text-primary"}
            `}
					>
						{connected ? "CONNECTED" : "NOT CONNECTED"}
					</Text>
				</View>
			</View>

			{/* Action */}
			<Pressable
				onPress={() => console.log("toggle service")}
				className={`
          px-4 py-2 rounded-lg border
          ${
						connected
							? "border-secondary/50 bg-secondary/10"
							: "border-accent/50 bg-accent/10"
					}
        `}
				style={({ pressed }) => ({
					transform: [{ scale: pressed ? 0.96 : 1 }],
				})}
			>
				<Text
					className={`
            text-xs font-semibold tracking-widest
            ${connected ? "text-secondary" : "text-accent"}
          `}
				>
					{connected ? "DISCONNECT" : "CONNECT"}
				</Text>
			</Pressable>
		</View>
	);
}
