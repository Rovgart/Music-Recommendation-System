import { Image, Pressable, ScrollView, Text, View } from "react-native";

export default function ExploreRoute() {
	const trendingPlaylists = [
		{
			name: "Indie Essentials",
			cover: "https://i.scdn.co/image/ab67706f00000002ac4a9432edc21f9ce12b1c06",
		},
		{
			name: "Rock Revival",
			cover: "https://i.scdn.co/image/ab67706f00000003258dfd2cf064ed29fda71f34",
		},
		{
			name: "Mood Booster",
			cover: "https://i.scdn.co/image/ab67706f00000003f568cea5c42a3a2b4131473a",
		},
	];

	const topArtists = [
		{
			name: "The Strokes",
			photo: "https://i.scdn.co/image/ab6761610000e5ebfddcd9a316bed36fb1d8e33c",
		},
		{
			name: "Arctic Monkeys",
			photo: "https://i.scdn.co/image/ab6761610000e5eb2d440b36d0f5bd8b7cbdeb18",
		},
		{
			name: "Tame Impala",
			photo: "https://i.scdn.co/image/ab6761610000e5eb1de8f2dbabdfa81857232e48",
		},
	];

	const suggestedForYou = [
		{
			title: "Late Night Vibes",
			cover: "https://i.scdn.co/image/ab67706f00000003bc992c91e8bd257a7b82d49f",
		},
		{
			title: "Fresh Indie",
			cover: "https://i.scdn.co/image/ab67706f000000033c750659ea104fd21d1b489a",
		},
	];

	return (
		<ScrollView
			className="flex-1 bg-background"
			contentContainerStyle={{ padding: 16, gap: 32 }}
			showsVerticalScrollIndicator={false}
		>
			<View className="gap-3">
				<Text className="text-text text-lg font-semibold tracking-widest">
					TRENDING NOW
				</Text>

				<ScrollView horizontal showsHorizontalScrollIndicator={false}>
					<View className="flex-row gap-4">
						{trendingPlaylists.map((pl) => (
							<Pressable
								key={pl.name}
								className="w-40 rounded-xl border border-primary/30 bg-primary/5 overflow-hidden"
								style={{
									shadowColor: "#C2410C",
									shadowOpacity: 0.3,
									shadowRadius: 8,
									shadowOffset: { width: 0, height: 0 },
									elevation: 4,
								}}
							>
								<Image source={{ uri: pl.cover }} className="w-full h-40" />
								<View className="p-3">
									<Text className="text-text font-medium">{pl.name}</Text>
								</View>
							</Pressable>
						))}
					</View>
				</ScrollView>
			</View>
			<View className="gap-3">
				<Text className="text-text text-lg font-semibold tracking-widest">
					TOP ARTISTS
				</Text>

				<ScrollView horizontal showsHorizontalScrollIndicator={false}>
					<View className="flex-row gap-5">
						{topArtists.map((artist) => (
							<Pressable key={artist.name} className="items-center w-20">
								<Image
									source={{ uri: artist.photo }}
									className="w-18 h-18 rounded-full border border-primary/40"
								/>
								<Text className="text-text text-xs mt-2 text-center">
									{artist.name}
								</Text>
							</Pressable>
						))}
					</View>
				</ScrollView>
			</View>
			<View className="gap-3">
				<Text className="text-text text-lg font-semibold tracking-widest">
					SUGGESTED FOR YOU
				</Text>

				<View className="gap-4">
					{suggestedForYou.map((item) => (
						<Pressable
							key={item.title}
							className="rounded-xl border border-primary/30 bg-primary/5 overflow-hidden"
							style={{
								shadowColor: "#C2410C",
								shadowOpacity: 0.25,
								shadowRadius: 8,
								shadowOffset: { width: 0, height: 0 },
								elevation: 3,
							}}
						>
							<Image source={{ uri: item.cover }} className="w-full h-40" />
							<View className="p-4">
								<Text className="text-text font-medium">{item.title}</Text>
							</View>
						</Pressable>
					))}
				</View>
			</View>
		</ScrollView>
	);
}
