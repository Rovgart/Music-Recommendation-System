import { create } from "zustand";

interface PlayerState {
	currentTrack: { title: string; artist: string; preview: string } | null;
	isPlaying: boolean;
	setCurrentTrack: (track: {
		title: string;
		artist: string;
		preview: string;
	}) => void;
	setPlaying: (playing: boolean) => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
	currentTrack: null,
	isPlaying: false,
	setCurrentTrack: (track) => set({ currentTrack: track, isPlaying: true }),
	setPlaying: (bool) => set({ isPlaying: bool }),
}));
