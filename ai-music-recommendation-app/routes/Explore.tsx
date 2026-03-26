import { DISCOVERY_VIBES, RANDOM_PROMPTS } from "@/constants/vibes";
import { usePlaylists } from "@/hooks/usePlaylists";
import { useModalStore } from "@/store/modalStore";
import { useAppTheme } from "@/store/ThemeContext";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { ExploreCard } from "../components/explore/ExploreCard";

export default function ExploreRoute() {
	const { theme } = useAppTheme();
	const { openModal } = useModalStore();
	const [activePrompt, setActivePrompt] = useState<string>("");
	const { generatePlaylist } = usePlaylists();

	const handleQuickGen = (vibe: { title: string; prompt: string }) => {
		setActivePrompt(vibe.prompt);
		openModal("quick-generate-modal");
		generatePlaylist(vibe.prompt);
	};

	const handleSurpriseMe = () => {
		const randomIndex = Math.floor(Math.random() * RANDOM_PROMPTS.length);
		const randomPrompt = RANDOM_PROMPTS[randomIndex];
		setActivePrompt(randomPrompt);
		openModal("quick-generate-modal");
		generatePlaylist(randomPrompt);
	};

	return (
		<View style={{ backgroundColor: theme.background }} className="flex-1">
			{/* PRZYWRÓCONY HEADER */}
			<View className="px-6 pt-16 pb-4">
				<Text
					style={{ color: theme.text }}
					className="text-4xl font-black uppercase tracking-tighter"
				>
					Explore
				</Text>
				<Text
					style={{ color: theme.primary }}
					className="font-bold tracking-widest text-xs uppercase opacity-70"
				>
					Tap a vibe to generate
				</Text>
			</View>

			<ScrollView
				className="flex-1"
				contentContainerStyle={{
					flexDirection: "row",
					flexWrap: "wrap",
					justifyContent: "space-between",
					paddingHorizontal: 16,
					paddingBottom: 100,
				}}
			>
				{DISCOVERY_VIBES.map((vibe) => (
					<ExploreCard
						key={vibe.id}
						title={vibe.title}
						icon={vibe.icon}
						color={vibe.color}
						onPress={() => handleQuickGen(vibe)}
					/>
				))}

				{/* Sekcja Surprise Me */}
				<View style={{ width: "100%" }} className="mt-4 mb-10">
					<Pressable
						onPress={handleSurpriseMe}
						style={({ pressed }) => ({
							backgroundColor: `${theme.primary}15`,
							borderColor: `${theme.primary}33`,
							transform: [{ scale: pressed ? 0.98 : 1 }],
						})}
						className="p-8 rounded-[40px] border-2 border-dashed flex-row items-center justify-between"
					>
						<View className="flex-1 mr-4">
							<Text
								style={{ color: theme.text }}
								className="text-2xl font-black uppercase italic"
							>
								Surprise Me
							</Text>
							<Text
								style={{ color: theme.text }}
								className="text-xs opacity-50"
							>
								Let AI decide your next journey
							</Text>
						</View>
						<View
							style={{ backgroundColor: theme.primary }}
							className="w-14 h-14 rounded-full items-center justify-center"
						>
							<AntDesign name="gift" size={28} color="#000" />
						</View>
					</Pressable>
				</View>
			</ScrollView>
		</View>
	);
}
