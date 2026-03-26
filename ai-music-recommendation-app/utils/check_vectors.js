const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");
admin.initializeApp({
	credential: admin.credential.cert(serviceAccount),
});
const db = admin.firestore();

async function findWrongVectors() {
	console.log("Rozpoczynam skanowanie bazy...");
	const snapshot = await db.collection("songs").get();

	let count384 = 0;
	let count1536 = 0;
	let others = 0;

	snapshot.forEach((doc) => {
		const data = doc.data();
		if (data.vibe_vector && Array.isArray(data.vibe_vector)) {
			const len = data.vibe_vector.length;
			if (len === 384) {
				console.log(`⚠️ Znaleziono 384: ID: ${doc.id} (Tytuł: ${data.title})`);
				count384++;
			} else if (len === 1536) {
				count1536++;
			} else {
				console.log(`❓ Inny wymiar (${len}): ID: ${doc.id}`);
				others++;
			}
		} else {
			console.log(`❌ Brak wektora w dokumencie: ${doc.id}`);
		}
	});
}

findWrongVectors().catch(console.error);
