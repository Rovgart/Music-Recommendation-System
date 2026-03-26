import { usePlaylists } from "@/hooks/usePlaylists";
import { useModalStore } from "@/store/modalStore";
import { useAppTheme } from "@/store/ThemeContext";
import type { VibeScores } from "@/types";
import { Text, View } from "react-native";
import { RadarChart } from "react-native-gifted-charts";
import Button from "../buttons/button";
import CustomModal from "../modal/Modal";

function VibeAnalysisModal() {
	const { theme } = useAppTheme();
	const { closeModal, isOpen, modalType } = useModalStore();
	const { draft } = usePlaylists();
	const isVisible = isOpen && modalType === "vibe-analysis-modal";
	const vibeScores = draft?.vibeScores as VibeScores | undefined;
	const chartValues = vibeScores
		? [
				vibeScores.energy,
				vibeScores.relax,
				vibeScores.joy,
				vibeScores.dark,
				vibeScores.organic,
			]
		: [0, 0, 0, 0, 0];
	const chartLabels = ["Energy", "Relax", "Joy", "Dark", "Organic"];
	return (
		<CustomModal size="lg" isVisible={isVisible} onClose={closeModal}>
			<View className="items-center py-6">
				<Text
					style={{ color: theme.text }}
					className="text-xl font-black uppercase mb-6"
				>
					Vibe Radar Analysis
				</Text>
				<RadarChart
					data={chartValues}
					labels={chartLabels}
					maxValue={1}
					chartSize={280}
					labelConfig={{
						stroke: theme.text,
						fontWeight: "bold",
						fontSize: 14,
					}}
					dataLabels={chartValues.map((v) => v.toFixed(2))}
					dataLabelsConfig={{
						stroke: theme.primary,
						fontWeight: "bold",
						fontSize: 12,
					}}
					polygonConfig={{
						stroke: theme.primary,
						strokeWidth: 2,
						fill: theme.primary,
						opacity: 0.3,
					}}
					gridConfig={{
						stroke: theme.text,
						strokeWidth: 0.5,
						opacity: 0.2,
					}}
				/>
				<Text
					style={{ color: theme.text }}
					className="mt-6 text-center text-xs opacity-60 px-4"
				>
					A graph showing the decomposition of a query in vector space with
					respect to constant sentiment anchors.
				</Text>
				<View className="mt-7">
					<Button title="Close" onPress={() => closeModal()} />
				</View>
			</View>
		</CustomModal>
	);
}

export default VibeAnalysisModal;
