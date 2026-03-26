import BottomNav from "@/components/navigation/BottomNavigation";
import GlobalPlayerBar from "@/components/player/GlobalPlayerBar";
import { useAppTheme } from "@/store/ThemeContext";
import "react-native-get-random-values";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
	const { theme } = useAppTheme();
	return (
		<SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
			<GlobalPlayerBar />
			<BottomNav />
		</SafeAreaView>
	);
}
