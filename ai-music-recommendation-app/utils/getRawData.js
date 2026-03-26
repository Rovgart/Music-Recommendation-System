const admin = require("firebase-admin");
const fs = require("fs");
const serviceAccount = require("./serviceAccountKey.json");
const { OpenAI } = require("openai/client.js");

admin.initializeApp({
	credential: admin.credential.cert(serviceAccount),
});
const db = admin.firestore();
const openai = new OpenAI({
	apiKey: process.env.EXPO_PUBLIC_OPENAI_API_KEY,
});

async function seedFromDeezer() {
	try {
		const rawData = fs.readFileSync("raw_songs_deezer.json", "utf8");
		const songs = JSON.parse(rawData);

		console.log(
			`🚀 Znaleziono ${songs.length} piosenek. Rozpoczynam seeding...`,
		);

		for (const song of songs) {
			try {
				const textToEmbed = `Title: ${song.title}, Artist: ${song.artist}, Genre: ${song.genre}, Album: ${song.album}`;
				const response = await openai.embeddings.create({
					model: "text-embedding-3-small",
					input: textToEmbed,
					dimensions: 1536,
				});

				const vector = response.data[0].embedding;

				await db
					.collection("Songs")
					.doc(String(song.id))
					.set({
						title: song.title,
						artist: song.artist,
						genre: song.genre,
						cover: song.cover,
						preview: song.preview,
						album: song.album,
						vibe_vector: admin.firestore.FieldValue.vector(vector),
						createdAt: admin.firestore.FieldValue.serverTimestamp(),
					});
			} catch (err) {
				console.error(`❌ Błąd przy piosence ${song.id}:`, err.message);
			}
		}
	} catch (err) {
		console.error("💥 Błąd krytyczny:", err.message);
	}
}

seedFromDeezer();
