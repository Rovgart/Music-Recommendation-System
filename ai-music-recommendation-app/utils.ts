import { FirebaseError } from "firebase/app";
import type { ZodSchema } from "zod";
import type { Playlist, VibeScores } from "./types";

export const handleFirebaseError = (error: unknown): Error => {
	if (error instanceof FirebaseError) {
		switch (error.code) {
			case "permission-denied":
				return new Error("You don't have access to this resource");
			case "not-found":
				return new Error("Document not found");
			case "unavailable":
				return new Error("Service unavailable, please try again");
			case "deadline-exceeded":
				return new Error("Request timed out, please try again");
			default:
				return new Error("Database error occurred");
		}
	}

	if (error instanceof Error) {
		return error;
	}

	return new Error("An unexpected error occurred");
};

export const validateSchema = <T>(
	schema: ZodSchema<T>,
	data: unknown,
	errorMessage: string,
) => {
	const result = schema.safeParse(data);
	if (!result.success) {
		console.log(`${errorMessage}:`, result.error.format());
		throw new Error(`${errorMessage}: ${result.error.issues[0].message}`);
	}
	return result.data;
};

export const getVibeForPlaylist = (playlist: Playlist) => {
	if (!playlist.vibeScores) {
		return { energy: 0.5, relax: 0.5, joy: 0.5, dark: 0.5, organic: 0.5 };
	}
	return playlist.vibeScores;
};
export const countAverage = (
	playlist: Playlist[],
	sums: VibeScores,
): VibeScores => {
	const playlistLen = playlist.length;
	if (playlistLen === 0)
		return { energy: 0.5, relax: 0.5, joy: 0.5, dark: 0.5, organic: 0.5 };
	return {
		energy: sums.energy / playlist.length,
		relax: sums.relax / playlist.length,
		joy: sums.joy / playlist.length,
		dark: sums.dark / playlist.length,
		organic: sums.organic / playlist.length,
	};
};
export const sumUsersSpecificVibe = (playlists: Playlist[]) => {
	const sums = playlists.reduce(
		(acc, currValue) => {
			const vibe = getVibeForPlaylist(currValue);
			return {
				energy: acc.energy + vibe.energy,
				relax: acc.relax + vibe.relax,
				joy: acc.joy + vibe.joy,
				dark: acc.dark + vibe.dark,
				organic: acc.organic + vibe.organic,
			};
		},
		{ energy: 0, relax: 0, joy: 0, dark: 0, organic: 0 },
	);
	return countAverage(playlists, sums);
};
