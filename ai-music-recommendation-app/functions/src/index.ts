import * as admin from "firebase-admin";
import { defineSecret } from "firebase-functions/params";
import { onInit } from "firebase-functions/v2/core";
import { type CallableRequest, onCall } from "firebase-functions/v2/https";
import { OpenAI } from "openai";
import { ANCHORS } from "../anchors";
import type { VibeScoreResponse } from "../types/index";
import { calculateScore } from "./calculate_similiarity";

if (!admin.apps.length) {
	admin.initializeApp();
}
const openAiKey = defineSecret("OAI_KEY");
let openai: OpenAI;
onInit(() => {
	openai = new OpenAI({
		apiKey: openAiKey.value(),
	});
});
const getOpenAI = () => {
	if (!openai) throw new Error("OpenAI not initialized");
	return openai;
};
exports.generateHybridPlaylist = onCall(
	{ region: "us-central1", secrets: [openAiKey] },
	async (request: CallableRequest<{ mood: string }>) => {
		getOpenAI();
		const mood = request.data.mood;
		if (!mood) return { error: "Invalid or empty mood data" };

		try {
			const embeddingResponse = await openai.embeddings.create({
				model: "text-embedding-3-small",
				input: mood,
			});

			const queryVector = embeddingResponse.data[0].embedding;
			const db = admin.firestore();

			const querySnapshot = await db
				.collection("Songs")
				.findNearest({
					vectorField: "vibe_vector",
					queryVector: admin.firestore.FieldValue.vector(queryVector),
					distanceMeasure: "COSINE",
					limit: 15,
					distanceResultField: "vector_distance",
				})
				.get();

			const playlist = querySnapshot.docs.map((doc) => {
				const docData = doc.data();
				const rawDistance = docData.vector_distance;
				const matchScore =
					typeof rawDistance === "number"
						? Math.max(0, Math.min(100, Math.round((1 - rawDistance) * 100)))
						: 0;

				return {
					id: doc.id,
					...docData,
					vibe_vector: null,
					matchScore: matchScore,
				};
			});

			return { playlist };
		} catch (error) {
			console.error("OpenAI/Firestore Error:", error);
			return { error: "Failed to generate playlist" };
		}
	},
);

exports.getVibeAnalysis = onCall(
	{ region: "us-central1", secrets: [openAiKey] },
	async (
		req: CallableRequest<{ mood: string }>,
	): Promise<VibeScoreResponse> => {
		getOpenAI();
		try {
			const mood = req.data.mood;
			const embeddingResponse = await openai.embeddings.create({
				model: "text-embedding-3-small",
				input: mood,
			});
			console.log(mood);
			console.log(embeddingResponse);
			const userVector = embeddingResponse.data[0].embedding;
			const scores = {
				energy: calculateScore(userVector, ANCHORS.V_ENERGY),
				relax: calculateScore(userVector, ANCHORS.V_RELAX),
				joy: calculateScore(userVector, ANCHORS.V_JOY),
				dark: calculateScore(userVector, ANCHORS.V_DARKNESS),
				organic: calculateScore(userVector, ANCHORS.V_ORGANIC),
			};
			console.log("Anchors", ANCHORS);
			console.log(userVector);
			console.log(scores);
			return { vibeScores: scores };
		} catch (error) {
			console.error("Vibe Analysis Error:", error);
			throw new Error("Failed to analyze vibe");
		}
	},
);
