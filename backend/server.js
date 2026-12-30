const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;

app.use(cors());
let posts = [];
app.get("/posts", (req, res) => {
	res.send(posts);
});

async function loadPosts() {
	const response = await fetch("https://jsonplaceholder.typicode.com/posts");
	posts = await response.json();
}
app.listen(port, async () => {
	await loadPosts();
	console.log(`its listening on ${port}`);
});
