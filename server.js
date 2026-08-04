import express from "express";
import morgan from "morgan";
import pagesRouter from "./routes/pages.js";
import entriesRouter from "./routes/entries.js";
import apiRouter from "./routes/api.js";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.js";
import adminRouter from "./routes/admin.js";
import { attachUser } from "./middleware/attachUser.js";

const app = express();
const PORT = process.env.PORT || 3000;
const SESSION_SECRET =
  process.env.SESSION_SECRET || "dev-secret-change-in-production";
await mongoose.connect(
  process.env.MONGODB_URI ||
    "mongodb://dev:devpassword@mongo:27017/devdb?authSource=admin",
);

app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(morgan("dev"));
app.use(cookieParser(SESSION_SECRET));
app.use(attachUser);

app.use(authRouter);
app.use("/admin", adminRouter);
app.use("/entries", entriesRouter);
app.use("/api", apiRouter);
app.use("/", pagesRouter);

app.get("/about", (req, res) => {
  res.render("about", { title: "About" });
});

app.use((req, res) => {
  res.status(404).send("Page not found.");
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Something went wrong.");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running at http://0.0.0.0:${PORT}`);
});
// work in progress
// step one
// step two
// step three
// checkpoint 1
// checkpoint 2
// checkpoint 3
// BUG: off-by-one introduced here
// checkpoint 4
// checkpoint 5
// stable checkpoint
// hotfix: correct the startup log message
// added from a second worktree
