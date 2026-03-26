import { sumUsersSpecificVibe } from "@/utils";
import { useMemo } from "react";
import { usePlaylists } from "./usePlaylists";

export const useVibeAnalytics = () => {
	const { playlists } = usePlaylists();
	console.log(playlists);
	const vibeStats = useMemo(() => {
		if (!playlists) return null;
		return sumUsersSpecificVibe(playlists);
	}, [playlists]);

	return vibeStats;
};
