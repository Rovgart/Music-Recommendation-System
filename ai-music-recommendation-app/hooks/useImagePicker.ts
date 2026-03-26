import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import Toast from "react-native-toast-message";

export const useImagePicker = () => {
	const [image, setImage] = useState<string | null>(null);
	const pickImage = async () => {
		const permissionResult =
			await ImagePicker.requestMediaLibraryPermissionsAsync();
		if (!permissionResult.granted) {
			Toast.show({
				type: "error",
				text1: "Permission required",
				text2: "Permission to access the media library is required.",
			});
			return;
		}
		const result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ["images"],
			allowsEditing: true,
			aspect: [4, 3],
			quality: 1,
		});
		if (!result.canceled) {
			setImage(result.assets[0].uri);
		}
	};
	return {
		image,
		pickImage,
	};
};
