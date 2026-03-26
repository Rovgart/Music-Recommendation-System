import {
	type FirebaseAuthTypes,
	getAuth,
	onAuthStateChanged,
	signOut,
} from "@react-native-firebase/auth";
import { create } from "zustand";

type AuthState = {
	user: FirebaseAuthTypes.User | null;
	loading: boolean;
	isInitialized: boolean;
	isAuthenticated: boolean;
	initAuthListener: () => () => void;
	logout: () => void;
	setAuth: (user: FirebaseAuthTypes.User) => void;
};
export const useAuthStore = create<AuthState>((set) => ({
	user: null,
	isInitialized: false,
	isAuthenticated: false,
	loading: false,
	initAuthListener: () => {
		set({ isInitialized: false });
		return onAuthStateChanged(getAuth(), (user) => {
			set({
				user,
				isAuthenticated: !!user,
				isInitialized: true,
			});
		});
	},

	logout: async () => {
		await signOut(getAuth());
	},
	setAuth: (user: FirebaseAuthTypes.User) =>
		set({
			user,
			isAuthenticated: !!user,
			isInitialized: true,
			loading: false,
		}),
}));
