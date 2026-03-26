import z from "zod";

export const configSchema = z.object({
	EXPO_PUBLIC_FIREBASE_API_KEY: z
		.string()
		.nonempty("EXPO_PUBLIC_FIREBASE_API_KEY cannot be empty"),
	EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN: z
		.string()
		.nonempty("EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN cannot be empty"),
	EXPO_PUBLIC_FIREBASE_PROJECT_ID: z
		.string()
		.nonempty("EXPO_PUBLIC_FIREBASE_PROJECT_ID cannot be empty"),
	EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET: z
		.string()
		.nonempty("EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET cannot be empty"),
	EXPO_PUBLIC_FIREBASE_MESSAGE_SENDER_ID: z
		.string()
		.nonempty("EXPO_PUBLIC_FIREBASE_MESSAGE_SENDER_ID cannot be empty"),
	EXPO_PUBLIC_FIREBASE_APP_ID: z
		.string()
		.nonempty("EXPO_PUBLIC_FIREBASE_APP_ID cannot be empty"),
	EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID: z
		.string()
		.nonempty("EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID cannot be empty"),
	EXPO_PUBLIC_OPENAI_API_KEY: z
		.string()
		.nonempty("EXPO_PUBLIC_OPENAI_API_KEY cannot be empty"),
});

export type ConfigSchemaT = z.infer<typeof configSchema>;
