// constants/themes.ts
export type ThemeType = "vintage" | "synthwave" | "studio";
export const themes = {
	vintage: {
		id: "vintage",
		label: "Old Amplifier",
		primary: "#C2410C",
		background: "#121212", // Głębsza czerń dla kontrastu
		card: "#1E1E1E",
		text: "#F5F5F5",
	},
	synthwave: {
		id: "synthwave",
		label: "Neon Horizon",
		primary: "#DB2777", // Mocny róż
		background: "#0F172A", // Ciemny granat
		card: "#1E293B",
		text: "#22D3EE", // Cyjan
	},
	studio: {
		id: "studio",
		label: "Deep Studio",
		primary: "#059669", // Studyjna zieleń (jak diody)
		background: "#111827",
		card: "#1F2937",
		text: "#E5E7EB",
	},
};
