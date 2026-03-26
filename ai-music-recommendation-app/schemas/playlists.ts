import { z } from "zod";

const VibeScoresSchema = z.object({
	energy: z.number().min(0).max(1),
	relax: z.number().min(0).max(1),
	joy: z.number().min(0).max(1), // nastrój
	dark: z.number().min(0).max(1), // nastrój
	organic: z.number().min(0).max(1), // nastrój
});
export type VibeScoreSchema = z.infer<typeof VibeScoresSchema>;
// Schemat pojedynczej piosenki
export const SongSchema = z.object({
	title: z.string().nonempty("Title is required"),
	artist: z.string().nonempty("Artist is required"),
	album: z.string().nonempty("Album cannot be empty"),
	cover: z.string().optional(),
	matchScore: z.number(),
	preview: z
		.string()
		.url("Invalid preview URL")
		.nullable()
		.or(z.string().length(0)),
	vector_distance: z.number(),
});
export const PlaylistSaveSchema = z.object({
	userId: z.string(),
	playlistName: z.string().min(1).max(100),
	songs: z.array(SongSchema).min(1, "Playlist cannot be empty"),
	prompt: z.string().optional(),
	vibeScores: VibeScoresSchema,
});
export const playlistSaveSchema = z.object({
	playlistName: z.string().nonempty("Please enter playlist name"),
});
export type PlaylistSaveSchemaValue = z.infer<typeof playlistSaveSchema>;
