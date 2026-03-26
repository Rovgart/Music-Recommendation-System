import { getNotifications } from "@/api/api";
import { db } from "@/firebase";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { doc, updateDoc } from "firebase/firestore";

export const NOTIFICATIONS_KEY = ["notifications"];

export const useNotifications = () => {
	const queryClient = useQueryClient();
	const {
		data: notifications,
		isLoading,
		isError,
		refetch,
	} = useQuery({
		queryKey: NOTIFICATIONS_KEY,
		queryFn: getNotifications,
		refetchInterval: 30000,
	});

	const { mutate: markAsRead } = useMutation({
		mutationFn: async (notificationId: string) => {
			const docRef = doc(db, "notifications", notificationId);
			await updateDoc(docRef, { isRead: true });
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_KEY });
		},
	});
	const unreadCount = notifications?.filter((n) => !n.isRead).length || 0;

	return {
		notifications,
		isLoading,
		isError,
		unreadCount,
		markAsRead,
		refetch,
	};
};
