import { auth } from "@/firebase";
import type { LoginFormValues, RegisterFormValues } from "@/schemas/auth";
import { InferenceClient } from "@huggingface/inference";
import { FirebaseError } from "firebase/app";
import {
	createUserWithEmailAndPassword,
	signInWithEmailAndPassword,
} from "firebase/auth";

type ClassificationResponse = {
	label: string;
	score: number;
};
export const registerUser = async (data: RegisterFormValues) => {
	try {
		const userCredential = await createUserWithEmailAndPassword(
			auth,
			data.email,
			data.password,
		);
		const user = userCredential.user;
		console.log("User registered", user);

		return { success: true, user };
	} catch (error) {
		if (error instanceof FirebaseError) {
			switch (error.code) {
				case "auth/email-already-in-use":
					return { success: false, error: "This email is already registered" };

				case "auth/invalid-email":
					return { success: false, error: "Invalid email" };

				case "auth/weak-password":
					return { success: false, error: "Password is too weak" };

				default:
					return { success: false, error: "Error occurred during signing up" };
			}
		}
		return { success: false, error: "Unknown error occurred" };
	}
};
export const loginUser = async (data: LoginFormValues) => {
	try {
		const res = await signInWithEmailAndPassword(
			auth,
			data.email,
			data.password,
		);
		const user = res.user;
		return { success: true, user };
	} catch (error) {
		if (error instanceof FirebaseError) {
			switch (error.code) {
				case "auth/invalid-email":
					return { success: false, error: "Invalid email address" };

				case "auth/user-disabled":
					return { success: false, error: "This account has been blocked" };

				case "auth/user-not-found":
					return { success: false, error: "User not found" };

				case "auth/wrong-password":
					return { success: false, error: "Incorrect password" };

				case "auth/invalid-credential":
					return { success: false, error: "Incorrect email or password" };

				case "auth/too-many-requests":
					return {
						success: false,
						error: "Too many attempts. Try again later",
					};

				default:
					return { success: false, error: "Error occurred during login" };
			}
		}
	}
	return { success: false, error: "Unknown error occurred" };
};
export class HuggingFaceService {
	private apiKey: string;
	private client: InferenceClient;
	constructor(apiKey: string) {
		if (!apiKey) {
			throw new Error("Hugging Face API key is required");
		}
		this.apiKey = apiKey;
		this.client = new InferenceClient(this.apiKey);
	}
	async classifyText(
		model: string,
		inputs: string,
	): Promise<ClassificationResponse> {
		try {
			const response = await this.client.textClassification({ inputs, model });
			return response[0];
		} catch (error) {
			console.error("Error classifying text:", error);
			throw error;
		}
	}
}
