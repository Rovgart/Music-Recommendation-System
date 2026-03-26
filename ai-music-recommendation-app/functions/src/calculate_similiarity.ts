export function cosineSimilarity(vecA: number[], vecB: number[]) {
	if (!vecA || !vecB) {
		console.error("Similarity Error: One of the vectors is missing");
		return 0;
	}
	if (vecA.length !== vecB.length) {
		console.error(
			`Similarity Error: Dimension mismatch! A: ${vecA.length}, B: ${vecB.length}`,
		);
		return 0;
	}

	let dotProduct = 0;
	let normA = 0;
	let normB = 0;

	for (let i = 0; i < vecA.length; i++) {
		dotProduct += vecA[i] * vecB[i];
		normA += vecA[i] * vecA[i];
		normB += vecB[i] * vecB[i];
	}

	const magnitude = Math.sqrt(normA) * Math.sqrt(normB);

	if (magnitude === 0) return 0;

	const result = dotProduct / magnitude;

	return Number.isNaN(result) ? 0 : result;
}

export function calculateScore(userVec: number[], anchorVec: number[]) {
	const similarity = cosineSimilarity(userVec, anchorVec);
	const min = 0.2;
	const max = 0.5;

	let score = (similarity - min) / (max - min);

	if (score < 0) score = 0;
	if (score > 1) score = 1;

	return Number(score.toFixed(4));
}
