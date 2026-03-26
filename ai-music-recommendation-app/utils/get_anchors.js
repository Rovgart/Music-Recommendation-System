// Security violation
const axios = require("axios");

async function getVector(text) {
	const response = await axios.post(
		"https://api.openai.com/v1/embeddings",
		{
			input: text,
			model: "text-embedding-3-small",
		},
		{
			headers: {
				Authorization: `Bearer `, // OPENAI API KEY HERE
				"Content-Type": "application/json",
			},
		},
	);
	return response.data.data[0].embedding;
}

getVector(
	"acoustic, natural, organic, instrumental, live instruments, unplugged, raw, folk, classical, authentic timbre",
).then((vec) => console.log(JSON.stringify(vec)));
