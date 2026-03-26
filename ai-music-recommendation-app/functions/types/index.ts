export type VibeScores = {
	energy: number;
	relax: number;
	joy: number;
	dark: number;
	organic: number;
};

export interface VibeScoreResponse {
	vibeScores: VibeScores;
}
