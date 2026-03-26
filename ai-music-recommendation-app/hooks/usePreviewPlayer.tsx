import { Audio } from "expo-av";
import { useEffect, useState } from "react";

export const usePreviewPlayer = () => {
	const [sound, setSound] = useState<Audio.Sound | null>(null);
	const [playingUrl, setPlayingUrl] = useState<string | null>(null);

	async function playPreview(url: string) {
		if (sound && playingUrl === url) {
			await sound.stopAsync();
			setPlayingUrl(null);
			return;
		}
		if (sound) {
			await sound.unloadAsync();
		}

		const { sound: newSound } = await Audio.Sound.createAsync(
			{ uri: url },
			{ shouldPlay: true },
		);

		setSound(newSound);
		setPlayingUrl(url);

		newSound.setOnPlaybackStatusUpdate((status) => {
			if (status.isLoaded && status.didJustFinish) {
				setPlayingUrl(null);
			}
		});
	}

	useEffect(() => {
		return sound
			? () => {
					sound.unloadAsync();
				}
			: undefined;
	}, [sound]);

	return { playPreview, playingUrl };
};
