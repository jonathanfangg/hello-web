import { Router } from "express";
import { readFile, writeFile } from "fs/promises";

const router = Router();

router.get("/", (req, res) => {
  res.status(200).send("Hello, web!");
});

router.get("/hello", (req, res) => {
  res.status(200).send(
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

router.get("/entries", async (req, res) => {
  const data = await readFile("entries.json", "utf-8");
  const entries = JSON.parse(data);
  res.set("Cache-Control", "public, max-age=60");
  res.set("X-Total-Count", entries.length);
  res.status(200).render("entries", { entries });
});

router.get("/entries/:id", async (req, res) => {
  const data = await readFile("entries.json", "utf-8");
  const entries = JSON.parse(data);
  const entry = entries[req.params.id];
  if (!entry) {
    res.status(404).render("error");
    return;
  }
  res.status(200).render("entry", { entry });
});

router.post("/entries", async (req, res) => {
  const data = await readFile("entries.json", "utf-8");
  const entries = JSON.parse(data);
  const { title, body } = req.body;
  const newEntry = { title, body };
  entries.push(newEntry);
  await writeFile("entries.json", JSON.stringify(entries, null, 2));
  res.status(201).json(newEntry);
});

router.delete("/entries/:id", async (req, res) => {
  const data = await readFile("entries.json", "utf-8");
  const entries = JSON.parse(data);
  const id = parseInt(req.params.id);
  if (id < 0 || id >= entries.length) {
    res.status(404).json({ error: "Entry not found" });
    return;
  }
  entries.splice(id, 1);
  await writeFile("entries.json", JSON.stringify(entries, null, 2));
  res.status(204).send();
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
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const post = await response.json();
    titles.push(post.title);
  }
  res.status(200).json({ titles });
});

export default router;