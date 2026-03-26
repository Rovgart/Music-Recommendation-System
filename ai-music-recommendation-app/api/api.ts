import {
	type LoginFormValues,
	loginSchema,
	type RegisterFormValues,
	registerSchema,
} from "@/schemas/auth";
import { PlaylistSaveSchema } from "@/schemas/playlists";
import type {
	CloudFunctionResponse,
	Playlist,
	RecommendedSong,
	UpdateProfileRequestT,
	VibeScores,
} from "@/types";
import { handleFirebaseError, validateSchema } from "@/utils";
import {
	createUserWithEmailAndPassword,
	getAuth,
	sendEmailVerification,
	signInWithEmailAndPassword,
	updateProfile,
} from "@react-native-firebase/auth";
import firestore, {
	serverTimestamp,
	writeBatch,
} from "@react-native-firebase/firestore";
import functions from "@react-native-firebase/functions";

const DEFAULT_VIBE_SCORES: VibeScores = {
	energy: 0.5,
	relax: 0.5,
	dark: 0.5,
	organic: 0.5,
	joy: 0.5,
};
export const generatePlaylist = async (mood: string) => {
	const callable = await functions().httpsCallable<
		{ mood: string },
		{ playlist: RecommendedSong[] }
	>("generateHybridPlaylist");
	const result = await callable({ mood });
	return result.data.playlist;
};
export const getVibeAnalysis = async (mood: string) => {
	const callable = await functions().httpsCallable<
		{ mood: string },
		VibeScores
	>("getVibeAnalysis");
	const result = await callable({ mood });

	return result.data;
};

export interface DeezerSearchResponse {
	data: DeezerArtist[];
	total?: number;
	next?: string;
}
export interface DeezerArtist {
	id: number;
	name: string;
	link: string;
	picture: string;
	picture_small: string;
	picture_medium: string;
	picture_big: string;
	picture_xl: string;
	radio: boolean;
	tracklist: string;
	type: "artist";
}

export interface DeezerAlbum {
	id: number;
	title: string;
	link: string;
	cover: string;
	cover_small: string;
	cover_medium: string;
	cover_big: string;
	cover_xl: string;
	md5_image: string;
	record_type: string;
	tracklist: string;
	explicit_lyrics: boolean;
	position?: number;
	artist: DeezerArtist;
	type: "album";
}

export interface DeezerAlbumResponse {
	data: DeezerAlbum[];
	total?: number;
	next?: string;
}
export interface DeezerPlaylistUser {
	id: number;
	name: string;
	tracklist: string;
	type: "user";
}

export interface DeezerPlaylist {
	id: number;
	title: string;
	public: boolean;
	nb_tracks: number;
	link: string;
	picture: string;
	picture_small: string;
	picture_medium: string;
	picture_big: string;
	picture_xl: string;
	checksum: string;
	tracklist: string;
	creation_date: string;
	add_date: string;
	mod_date: string;
	md5_image: string;
	picture_type: string;
	user: DeezerPlaylistUser;
	type: "playlist";
}

export interface DeezerPlaylistResponse {
	data: DeezerPlaylist[];
	total?: number;
	next?: string;
}
export const resendVerificationEmail = async () => {
	const user = getAuth().currentUser;

	if (!user) {
		return { success: false, error: "No user found" };
	}

	try {
		await sendEmailVerification(user);

		return { success: true };
	} catch (error) {
		throw handleFirebaseError(error);
	}
};
export const getNotifications = async () => {
	const user = getAuth().currentUser;

	if (!user) {
		throw new Error("User is signed out");
	}

	try {
		const querySnapshot = await firestore()
			.collection("notifications")
			.where("userId", "==", user.uid)
			.get();

		return querySnapshot.docs.map((doc) => ({
			id: doc.id,
			...doc.data(),
		})) as any[];
	} catch (error) {
		throw handleFirebaseError(error);
	}
};

export const deletePlaylist = async (playlistId: string) => {
	const user = getAuth().currentUser;
	try {
		if (!user) {
			throw new Error("User is not signed in");
		}
		await deletePlaylist(playlistId);
	} catch (error) {
		throw handleFirebaseError(error);
	}
};

export const getUserPlaylists = async () => {
	const user = getAuth().currentUser;
	try {
		const querySnapshot = await firestore()
			.collection("playlists")
			.where("userId", "==", user?.uid)
			.get();

		return querySnapshot.docs.map((doc) => ({
			id: doc.id,
			...doc.data(),
		})) as Playlist[];
	} catch (error) {
		throw handleFirebaseError(error);
	}
};
export const savePlaylistWithValidation = async ({
	songs,
	vibeScores,
	title,
	originalPrompt,
}: {
	songs: RecommendedSong[];
	title: string;
	originalPrompt: string;
	vibeScores: VibeScores;
}) => {
	const user = getAuth().currentUser;
	try {
		const batch = writeBatch(firestore());
		const playlistRef = firestore().collection("playlist").doc();
		if (!user) throw new Error("Musisz być zalogowany");

		const userId = user.uid;
		const validatedPlaylist = {
			userId,
			playlistName: title,
			songs: songs,
			prompt: originalPrompt,
			vibeScores,
		};
		console.log(validatedPlaylist.vibeScores);
		const validatedNotificationResult = validateSchema(
			PlaylistSaveSchema,
			validatedPlaylist,
			"Error parsing validation schema",
		);
		batch.set(playlistRef, {
			...validatedPlaylist,
			createdAt: serverTimestamp(),
		});
		const notificationDoc = firestore().collection("notifications").doc();
		batch.set(notificationDoc, {
			...validatedNotificationResult,
			relatedId: playlistRef.id,
		});
		await batch.commit();

		return { success: true, id: playlistRef.id };
	} catch (error) {
		throw handleFirebaseError(error);
	}
};
export const handleCreatePlaylist = async (
	mood: string,
): Promise<CloudFunctionResponse> => {
	const [playlistResult, vibeResult] = await Promise.allSettled([
		generatePlaylist(mood),
		getVibeAnalysis(mood),
	]);
	const playlist =
		playlistResult.status === "fulfilled"
			? (playlistResult.value.data?.playlist ?? [])
			: [];
	const vibeScores =
		vibeResult.status === "fulfilled"
			? (vibeResult.value.data?.vibeScores ?? DEFAULT_VIBE_SCORES)
			: DEFAULT_VIBE_SCORES;
	if (playlistResult.status === "rejected") {
		throw new Error("Failed to generate playlist", {
			cause: playlistResult.reason,
		});
	}
	return {
		playlist,
		vibeScores,
	};
};
export const testFirebase = async () => {
	try {
		const q = await firestore().collection("Users").get();

		if (q.empty) {
			console.log("🔥 Połączono z Firebase, ale kolekcja 'songs' jest pusta.");
		} else {
			q.forEach((doc) => {
				console.log("✅ Sukces! Znaleziono piosenkę:", doc.data());
			});
		}
	} catch (error) {
		throw handleFirebaseError(error);
	}
};

export const registerUser = async (data: RegisterFormValues) => {
	try {
		const values = validateSchema(
			registerSchema,
			data,
			"Invalid register credentials format",
		);
		const userCredential = await createUserWithEmailAndPassword(
			getAuth(),
			values.email,
			values.password,
		);
		const user = userCredential.user;
		await sendEmailVerification(userCredential.user);

		return { success: true, user };
	} catch (error) {
		throw handleFirebaseError(error);
	}
};
export const logoutUser = async () => {
	await getAuth().signOut();
};
export const loginUser = async (data: LoginFormValues) => {
	try {
		const values = validateSchema(
			loginSchema,
			data,
			"Invalid login credentials format",
		);
		const res = await signInWithEmailAndPassword(
			auth,
			values.email,
			values.password,
		);
		const user = res.user;
		return { success: true, user };
	} catch (error) {
		throw handleFirebaseError(error);
	}
};
export const updateProf = async (newProfileData: UpdateProfileRequestT) => {
	const currUser = getAuth().currentUser;
	if (!currUser) {
		throw new Error("User token expired");
	}
	try {
		await updateProfile(currUser, { ...newProfileData });
	} catch (error) {
		throw handleFirebaseError(error);
	}
};
