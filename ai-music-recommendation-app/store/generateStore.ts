import type { Playlist, VibeScores } from "@/types";
import { create } from "zustand";

interface GenStore {
	lastResult: {
		playlist: Playlist[];
		vibeScores: VibeScores | null;
	};
	setLastResult: (data: {
		playlist: Playlist[];
		vibeScores: VibeScores | null;
	}) => void;
	reset: () => void;
}

export const useGenStore = create<GenStore>((set) => ({
	lastResult: {
		playlist: [],
		vibeScores: null,
	},
	setLastResult: (data) => set({ lastResult: data }),
	reset: () => set({ lastResult: { playlist: [], vibeScores: null } }),
}));
