import type { ThemeType, themes } from "@/constants/themes";
import { useAppTheme } from "@/store/ThemeContext";
import { useMemo } from "react";
import type { StyleSheet } from "react-native";

type StyleFactory<T> = (theme: (typeof themes)[ThemeType]) => T;

export const useStyles = <T extends StyleSheet.NamedStyles<T>>(
	factory: StyleFactory<T>,
) => {
	const { theme } = useAppTheme();

	return useMemo(() => factory(theme), [factory, theme]);
};
