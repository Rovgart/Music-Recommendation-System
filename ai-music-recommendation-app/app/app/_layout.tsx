import { useAuthStore } from "@/store/authStore";
import { Redirect, Slot } from "expo-router";
import "../../global.css";
export default function AppLayout() {
	const { loading, user } = useAuthStore();
	if (loading) {
		return null;
	}
	if (!user) {
		return <Redirect href={"/auth/login"} />;
	}
	return <Slot />;
}
