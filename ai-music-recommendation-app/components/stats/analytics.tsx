import type { themes } from "@/constants/themes";
import type { VibeScores } from "@/types";
import { Text, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";

type AnalyticsPropsT = {
	vibeStats: VibeScores;
	theme: (typeof themes)["vintage"];
};
function Analytics({ vibeStats, theme }: AnalyticsPropsT) {
	const mappedVibeStats = Object.entries(vibeStats).map(([key, value]) => {
		const numValue = Number(value.toFixed(2));
		return {
			label: key.charAt(0).toUpperCase() + key.slice(1),
			value: numValue,
			frontColor: numValue > 0.5 ? theme.text : theme.primary,
		};
	});

	return (
		<View
			style={{
				backgroundColor: theme.background,
				// padding: 24,
				// borderRadius: 16,
				// margin: 16,
				// elevation: 4,
			}}
		>
			<Text
				style={{
					color: theme.text,
					fontSize: 22,
					fontWeight: "bold",
					marginBottom: 32,
				}}
			>
				Your vibe
			</Text>

			<BarChart
				data={mappedVibeStats}
				barWidth={30}
				spacing={30}
				maxValue={1}
				yAxisTextStyle={{ color: theme.text }}
				xAxisLabelTextStyle={{ color: theme.text, fontSize: 12 }}
				rulesColor={theme.text + "40"}
				frontColor={theme.primary}
				roundToDigits={2}
				hideYAxisText
				hideRules
			/>
		</View>
	);
}
export default Analytics;
