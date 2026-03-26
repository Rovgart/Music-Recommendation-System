const axios = require("axios");
const fs = require("fs");

const GENRES = [
	"rock",
	"indie-rock",
	"punk-rock",
	"heavy-metal",
	"jazz",
	"pop",
	"hip-hop",
	"lo-fi",
	"synthwave",
	"classical",
	"reggae",
	"r&b",
	"techno",
	"folk",
	"blues",
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchSongsBySearch() {
	let allSongs = [];

	for (const genre of GENRES) {
		try {
			const searchQuery = genre.includes("-")
				? `"${genre.replace("-", " ")}"`
				: `"${genre}"`;
			const response = await axios.get(
				`https://api.deezer.com/search?q=genre:${searchQuery}&limit=150`,
			);

			if (response.data && response.data.data) {
				const tracks = response.data.data;

				const formattedSongs = tracks.map((track) => ({
					id: track.id,
					title: track.title,
					artist: track.artist.name,
					album: track.album.title,
					cover: track.album.cover_medium,
					preview: track.preview,
					genre: genre,
				}));

				const validSongs = formattedSongs.filter((s) => s.preview);

				allSongs = [...allSongs, ...validSongs];
				console.log(`✅ Pobrano ${validSongs.length} utworów dla: ${genre}`);
			}

			await sleep(300);
		} catch (error) {
			console.error(`❌ Błąd przy szukaniu ${genre}:`, error.message);
		}
	}
	const uniqueSongs = Array.from(
		new Map(allSongs.map((item) => [item.id, item])).values(),
	);

	fs.writeFileSync(
		"raw_songs_deezer.json",
		JSON.stringify(uniqueSongs, null, 2),
	);

	console.log(
		`\n🎉 Sukces! Zapisano ${uniqueSongs.length} unikalnych piosenek do pliku.`,
	);
}

fetchSongsBySearch();
