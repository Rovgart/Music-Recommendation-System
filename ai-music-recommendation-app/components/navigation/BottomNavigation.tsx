import Profile from "@/app/(protected)/profile";
import ExploreRoute from "@/routes/Explore";
import Home from "@/routes/Home";
import NotificationRoute from "@/routes/Notifications";
import Playlists from "@/routes/Playlists";
import { useAppTheme } from "@/store/ThemeContext";
import * as React from "react";
import { BottomNavigation } from "react-native-paper";

const BottomNav = () => {
	const { theme } = useAppTheme();
	const [index, setCurrentRoute] = React.useState(0);

	const [routes] = React.useState([
		{
			key: "home",
			title: "Generate",
			focusedIcon: "robot-excited",
			unfocusedIcon: "robot-excited-outline",
		},
		{ key: "albums", title: "Explore", focusedIcon: "album" },
		{
			key: "playlists",
			title: "Playlists",
			unfocusedIcon: "playlist-music",
			focusedIcon: "playlist-music-outline",
		},
		{
			key: "notifications",
			title: "Notifications",
			focusedIcon: "bell",
			unfocusedIcon: "bell-outline",
		},
		{
			key: "profile",
			title: "Profile",
			focusedIcon: "account-cog",
			unfocusedIcon: "account-cog",
		},
	]);

	const renderScene = BottomNavigation.SceneMap({
		home: Home,
		albums: ExploreRoute,
		playlists: Playlists,
		notifications: NotificationRoute,
		profile: Profile,
	});

	return (
		<BottomNavigation
			barStyle={{
				backgroundColor: theme.card,
				borderTopWidth: 1,
				borderTopColor: `${theme.primary}20`,
			}}
			navigationState={{ index, routes }}
			onIndexChange={setCurrentRoute}
			renderScene={renderScene}
			inactiveColor={`${theme.text}60`}
			activeColor={theme.primary}
			activeIndicatorStyle={{
				backgroundColor: `${theme.primary}20`,
			}}
		/>
	);
};

export default BottomNav;
