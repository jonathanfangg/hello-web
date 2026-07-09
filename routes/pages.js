import { Router } from "express";

const entries = [
  { title: "First note", body: "This is the first note." },
  { title: "Second note", body: "This is the second note." },
  { title: "Third note", body: "This is the third note." },
];

const router = Router();

router.get("/", (req, res) => {
  res.send("Hello, web!");
});

router.get("/hello", (req, res) => {
  res.send(
    "I am learning to build and deploy web servers using Node and Express.",
  );
});

router.get("/hello/:name", (req, res) => {
  res.send(`Hello, ${req.params.name}!`);
});

router.get("/repeat/:word", (req, res) => {
  const word = req.params.word;
  res.send(`${word} ${word} ${word}`);
});

router.get("/count", (req, res) => {
  const from = req.query.from || 1;
  const to = req.query.to || 10;
  res.send(`Counting from ${from} to ${to}.`);
});

router.get("/entries", (req, res) => {
  res.render("entries", { entries });
});

router.get("/entries/:id", (req, res) => {
  const entry = entries[req.params.id];
  if (!entry) {
    res.status(404).render("error");
    return;
  }
  res.render("entry", { entry });
});

export default router;
