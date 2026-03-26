import { z } from "zod";
export const NotificationSchema = z.object({
	userId: z.string(),
	type: z.enum(["ai_suggestion", "system", "playlist_saved"]),
	title: z.string().min(1),
	message: z.string().min(1),
	timestamp: z.number(),
	isRead: z.boolean().default(false),
});
