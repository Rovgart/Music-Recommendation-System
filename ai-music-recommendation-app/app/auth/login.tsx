import LoginForm from "@/components/forms/LoginForm";
import "../../global.css";
import AuthScreenLayout from "./AuthScreenLayout";
export default function Login() {
	// const { isAuthenticated, isInitialized } = useAuthStore();
	// useEffect(() => {
	// 	isInitialized && isAuthenticated ;
	// }, [isAuthenticated, isInitialized]);

	return (
		<AuthScreenLayout>
			<LoginForm />
		</AuthScreenLayout>
	);
}
