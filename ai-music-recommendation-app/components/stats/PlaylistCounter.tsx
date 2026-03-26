import type { themes } from "@/constants/themes";
import { Text, View } from "react-native";

type PlaylistCounterPropsT = {
	playlistCount: number;
	theme: (typeof themes)["vintage"];
};

function PlaylistCounter({ playlistCount, theme }: PlaylistCounterPropsT) {
	return (
		<View
			style={{
				backgroundColor: theme.card,
				borderColor: `${theme.primary}20`,
			}}
			className="py-8 rounded-[32px] border items-center justify-center"
    >
			<View className="items-center">
				<Text style={{ color: theme.text }} className="text-xl font-black">
					{playlistCount}
				</Text>
				<Text
					style={{ color: theme.primary }}
					className="text-[9px] font-bold tracking-widest opacity-60"
				>
					{"GENERATED PLAYLISTS"}
				</Text>
			</View>
		</View>
	);
}

export default PlaylistCounter;
