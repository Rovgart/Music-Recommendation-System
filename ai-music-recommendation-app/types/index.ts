export type RegisterRequestT = {
	email: string;
	password: string;
	repeatPassword: string;
};
export type LoginRequestT = {
	email: string;
	password: string;
};
export type User = {
	id: number;
	username: string;
	email: string;
};
export type LoginResponseT = {
	user: User;
	access_token: string;
	refresh_token?: string;
};

export interface Song {
	title: string;
	artist: string;
	album: string;
	genre: string;
	cover: string;
	preview: string;
	embedding: number;
	matchScore?: number;
}

export interface RecommendedSong {
	album: string;
	id: string;
	title: string;
	artist: string;
	genre: string;
	preview: string;
	embedding: number;
	cover?: string;
	matchScore: number;
	vibe_vector: null;
	vector_distance: number;
	createdAt: {
		_nanosecond: number;
		_seconds: number;
	};
}
export type UpdateProfileRequestT = {
	displayName?: string;
	photoUrl?: string;
};
export interface CloudFunctionResponse {
	playlist: RecommendedSong[];
	vibeScores: VibeScores;
}
export interface GeneratePlaylistRequest {
	mood: string;
}
export type Playlist = {
	id: string;
	album: string;
	artist: string;
	cover: string;
	genre: string;
	preview: string;
	title: string;
	matchScore?: number;
	vibeScores: VibeScores;
};
export type VibeScores = {
	energy: number;
	relax: number;
	joy: number;
	dark: number;
	organic: number;
};
export type PlaylistInput = { mood: string };
export type PlaylistResponse = { playlist: RecommendedSong[] };

export type VibeInput = { mood: string };
export type VibeResponse = { vibeScores: VibeScores };
