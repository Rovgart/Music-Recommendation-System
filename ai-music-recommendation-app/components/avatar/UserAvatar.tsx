import { Image } from "expo-image";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type UserAvatarPropsT = {
	img?: string | null;
	size?: number;
	onPress?: () => void; // Dodajemy opcjonalny callback
};

function UserAvatar({ img, size = 80, onPress }: UserAvatarPropsT) {
	const Wrapper = onPress ? TouchableOpacity : View;

	return (
		<Wrapper
			onPress={onPress}
			activeOpacity={0.8}
			style={{ width: size, height: size }}
		>
			{img ? (
				<Image
					source={img}
					style={{ width: size, height: size, borderRadius: size / 2 }}
					contentFit="cover"
					transition={500}
				/>
			) : (
				<View
					style={[
						styles.placeholder,
						{ width: size, height: size, borderRadius: size / 2 },
					]}
				>
					<Text style={{ fontSize: size * 0.4 }}>?</Text>
				</View>
			)}
		</Wrapper>
	);
}

const styles = StyleSheet.create({
	placeholder: {
		backgroundColor: "#e1e1e1",
		justifyContent: "center",
		alignItems: "center",
	},
});

export default UserAvatar;
