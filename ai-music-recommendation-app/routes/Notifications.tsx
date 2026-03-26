import { useNotifications } from "@/hooks/useNotifications";
import { useAppTheme } from "@/store/ThemeContext";
import AntDesign from "@expo/vector-icons/AntDesign";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import React from "react";
import {
	ActivityIndicator,
	FlatList,
	Pressable,
	Text,
	View,
} from "react-native";

dayjs.extend(relativeTime);

export default function NotificationRoute() {
	const { theme } = useAppTheme();
	const { notifications, isLoading, refetch, markAsRead } = useNotifications();
	console.log(notifications);
	const renderIcon = (type: string, isRead: boolean) => {
		const iconColor = isRead ? theme.text : theme.background;
		switch (type) {
			case "ai_suggestion":
				return <AntDesign name="bulb" size={20} color={iconColor} />;
			case "system":
				return <AntDesign name="setting" size={20} color={iconColor} />;
			case "playlist_saved":
				return <AntDesign name="check-circle" size={20} color={iconColor} />;
			default:
				return <AntDesign name="notification" size={20} color={iconColor} />;
		}
	};

	if (isLoading) {
		return (
			<View
				style={{ backgroundColor: theme.background }}
				className="flex-1 items-center justify-center"
			>
				<ActivityIndicator color={theme.primary} />
			</View>
		);
	}

	return (
		<View style={{ backgroundColor: theme.background }} className="flex-1">
			{/* Header */}
			<View
				style={{ borderBottomColor: `${theme.primary}10` }}
				className="px-6 pt-12 pb-6 border-b"
			>
				<Text
					style={{ color: theme.text }}
					className="text-3xl font-bold tracking-tighter uppercase"
				>
					Inbox
				</Text>
				<Text
					style={{ color: theme.primary }}
					className="opacity-60 font-medium"
				>
					Your AI vibe updates and system alerts
				</Text>
			</View>

			<FlatList
				data={notifications}
				keyExtractor={(item) => item.id}
				contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
				refreshing={isLoading}
				onRefresh={refetch}
				ListEmptyComponent={() => (
					<View className="flex-1 items-center justify-center py-20 opacity-30">
						<AntDesign name="inbox" size={48} color={theme.text} />
						<Text
							style={{ color: theme.text }}
							className="mt-4 font-bold uppercase tracking-widest text-xs"
						>
							All caught up!
						</Text>
					</View>
				)}
				renderItem={({ item }) => (
					<Pressable
						// KLUCZOWA ZMIANA: Oznaczanie jako przeczytane po kliknięciu
						onPress={() => !item.isRead && markAsRead(item.id)}
						style={{
							backgroundColor: item.isRead
								? `${theme.primary}05`
								: `${theme.primary}15`,
							borderColor: item.isRead ? "transparent" : `${theme.primary}40`,
						}}
						className="mb-4 p-5 rounded-[24px] flex-row items-start border"
					>
						{/* Container ikony */}
						<View
							style={{
								backgroundColor: item.isRead
									? `${theme.primary}20`
									: theme.primary,
							}}
							className="w-11 h-11 rounded-2xl items-center justify-center mr-4 shadow-sm"
						>
							{renderIcon(item.type, item.isRead)}
						</View>

						<View className="flex-1">
							<View className="flex-row justify-between items-center mb-1">
								<Text
									numberOfLines={1}
									style={{ color: theme.text }}
									className={`text-sm flex-1 mr-2 ${item.isRead ? "opacity-60" : "font-bold"}`}
								>
									{item.title}
								</Text>
								<Text
									style={{ color: theme.text }}
									className="text-[9px] font-black opacity-30 uppercase tracking-tighter"
								>
									{dayjs(item.timestamp).fromNow()}
								</Text>
							</View>
							<Text
								style={{ color: theme.text }}
								className="text-xs leading-4 opacity-50"
							>
								{item.message}
							</Text>
						</View>

						{!item.isRead && (
							<View
								style={{ backgroundColor: theme.primary }}
								className="absolute top-5 right-5 w-2 h-2 rounded-full"
							/>
						)}
					</Pressable>
				)}
			/>
		</View>
	);
}
