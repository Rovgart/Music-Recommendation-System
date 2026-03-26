import { type ThemeType, themes } from "@/constants/themes";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type React from "react";
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from "react";

type ThemeContextType = {
	theme: (typeof themes)[ThemeType];
	themeName: ThemeType;
	setThemeName: (name: ThemeType) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
	const [isReady, setIsReady] = useState(false);
	const [themeName, setThemeName] = useState<ThemeType>("vintage");
	const handleSetTheme = useCallback((name: ThemeType) => {
		setThemeName(name);
		AsyncStorage.setItem("app_theme", name);
	}, []);
	const value = useMemo(
		() => ({
			theme: themes[themeName],
			themeName,
			setThemeName: handleSetTheme,
		}),
		[themeName, handleSetTheme],
	);
	useEffect(() => {
		AsyncStorage.getItem("app_theme").then((saved) => {
			if (saved && saved in themes) {
				setThemeName(saved as ThemeType);
			}
		});
		setIsReady(true);
	}, []);
	if (!isReady) return null;

	return (
		<ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
	);
};

export const useAppTheme = () => {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error("useAppTheme must be used within ThemeProvider");
	}
	return context;
};
