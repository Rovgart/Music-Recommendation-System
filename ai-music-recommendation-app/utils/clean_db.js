const admin = require("firebase-admin");

// Inicjalizacja (pamiętaj o ustawieniu ścieżki do klucza serwisowego lub użyciu domyślnych poświadczeń)
const serviceAccount = require("./serviceAccountKey.json");
admin.initializeApp({
	credential: admin.credential.cert(serviceAccount),
});
const db = admin.firestore();

async function cleanDatabase() {
	try {
		const snapshot = await db.collection("songs").get();

		if (snapshot.empty) {
			console.log("❌ Nie znaleziono żadnych dokumentów w kolekcji 'songs'.");
			return;
		}

		console.log(
			`📊 Znaleziono łącznie ${snapshot.size} dokumentów. Analizowanie...`,
		);

		let deletedCount = 0;
		let okCount = 0;
		let batchCount = 0;

		for (const doc of snapshot.docs) {
			const data = doc.data();
			const v = data.vibe_vector;

			const isValid = v && Array.isArray(v) && v.length === 1536;

			if (!isValid) {
				await doc.ref.delete();
				deletedCount++;
				batchCount++;

				if (batchCount >= 50) {
					batchCount = 0;
				}
			} else {
				okCount++;
			}
		}
	} catch (error) {
		console.error("❌ Wystąpił błąd podczas czyszczenia:", error);
	}
}

cleanDatabase();
