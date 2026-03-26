import {
	loginUser,
	logoutUser,
	registerUser,
	resendVerificationEmail,
	updateProf,
} from "@/api/api";
import type { RegisterFormValues } from "@/schemas/auth";
import { useAuthStore } from "@/store/authStore";
import type { LoginRequestT } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import Toast from "react-native-toast-message";
export const useAuthMutations = () => {
	const queryClient = useQueryClient();
	const {
		mutate: loginMutate,
		isError: isLoginError,
		isPending: isLoginPending,
	} = useMutation({
		mutationFn: (userData: LoginRequestT) => loginUser(userData),
		onSuccess: () => {
			Toast.show({
				type: "success",
				text1: "Successfully logged in",
				text2: "Welcome back! 🎉",
				visibilityTime: 2000,
			});
		},
		onError(error) {
			Toast.show({
				type: "error",
				text1: "Failed to sign in",
				text2: error.message || "An unexpected error occurred",
			});
		},
	});

	const {
		mutate: registerMutate,
		isPending: isRegisterPending,
		isError: isRegisterError,
	} = useMutation({
		mutationFn: (data: RegisterFormValues) => registerUser(data),
		onSuccess: () => {
			router.push("/auth/verify");
		},
		onError: (error) => {
			Toast.show({
				type: "error",
				text1: "Failed to sign up",
				text2: error.message,
			});
		},
	});
	const {
		mutate: logoutMutate,
		isPending: isLogoutPending,
		isError: isLogoutError,
	} = useMutation({
		mutationFn: logoutUser,
		onSuccess: () => {
			queryClient.clear();
			useAuthStore.getState().logout();
			Toast.show({
				type: "success",
				text1: "Successfully logged out",
			});
		},
	});
	const {
		mutate: resendEmailMutate,
		isSuccess: isResendEmailSuccess,
		isPending: isResendEmailPending,
		isError: isResendEmailError,
	} = useMutation({
		mutationFn: () => resendVerificationEmail(),
		onSuccess: () => {
			Toast.show({
				type: "success",
				text1: "Email sent!",
				text2: "Check your inbox (and spam folder)",
			});
		},
	});
	const {
		mutate: updateProfileMutation,
		isPending: isUpdatingProfile,
		isSuccess: isUpdatingProfileSuccess,
		isError: isUpdatingProfileError,
	} = useMutation({
		mutationFn: updateProf,
		onSuccess: () => {
			Toast.show({
				type: "success",
				text1: "Updated profile successfully",
			});
		},
		onError: (error) => {
			Toast.show({
				type: "error",
				text1: "Failed to update the profile",
				text2: error.message,
			});
		},
	});
	return {
		loginMutate,
		isLoginError,
		isLoginPending,
		registerMutate,
		isRegisterPending,
		isRegisterError,
		logoutMutate,
		isLogoutError,
		isLogoutPending,
		resendEmailMutate,
		isResendEmailSuccess,
		isResendEmailPending,
		isResendEmailError,
		updateProfileMutation,
		isUpdatingProfile,
		isUpdatingProfileError,
		isUpdatingProfileSuccess,
	};
};
