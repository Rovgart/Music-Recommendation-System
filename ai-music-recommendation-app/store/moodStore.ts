import type { RecommendedSong } from "@/types";
import { create } from "zustand";

type MoodState = {
	step: "select-mood" | "select-category";
	setStep: (step: "select-mood" | "select-category") => void;
	selectedMood: string | null;
	selectedCategory: string | null;
	setSelectedMood: (id: string | null) => void;
	setMoodCategory: (id: string | null) => void;
	resetMood: () => void;
	generatedPlaylists: RecommendedSong[];
	setGeneratedPlaylists: (playlists: RecommendedSong[]) => void;
};
export const useMoodStore = create<MoodState>((set) => ({
	generatedPlaylists: [],
	setGeneratedPlaylists: (playlists) =>
		set(() => ({ generatedPlaylists: playlists })),
	step: "select-category",
	setStep: (step) => set(() => ({ step })),
	selectedMood: null,
	selectedCategory: null,
	setSelectedMood: (id) => set(() => ({ selectedMood: id })),
	setMoodCategory: (id) =>
		set(() => ({
			selectedCategory: id,
			selectedMood: null,
			step: "select-mood",
		})),
	resetMood: () => set(() => ({ selectedMood: null, selectedCategory: null })),
}));
