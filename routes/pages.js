import { Router } from "express";
const router = Router();

router.get("/", (req, res) => {
  res.status(200).send("Hello, web!");
});

router.get("/hello", (req, res) => {
  res
    .status(200)
    .send(
      "I am learning to build and deploy web servers using Node and Express.",
    );
});

router.get("/hello/:name", (req, res) => {
  res.status(200).send(`Hello, ${req.params.name}!`);
});

router.get("/repeat/:word", (req, res) => {
  const word = req.params.word;
  res.status(200).send(`${word} ${word} ${word}`);
});

router.get("/count", (req, res) => {
  const from = req.query.from || 1;
  const to = req.query.to || 10;
  res.status(200).send(`Counting from ${from} to ${to}.`);
});

router.get("/random-post", async (req, res) => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  const post = await response.json();
  res.status(200).json(post);
});

router.get("/three-posts", async (req, res) => {
  const ids = [1, 2, 3];
  const titles = [];
  for (const id of ids) {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}`,
    );
    const post = await response.json();
    titles.push(post.title);
  }
  res.status(200).json({ titles });
});

export default router;
