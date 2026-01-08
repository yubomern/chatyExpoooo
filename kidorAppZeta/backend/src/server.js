import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import parentRoutes from "./routes/parentRoutes.js";
import childRoutes from "./routes/childRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import quizRoutes from "./routes/quizRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import http from "http";
import mongoose from "mongoose";

import socketServer from "./socket.js";
dotenv.config();

const app = express();
app.use(helmet());
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UPLOAD_DIR = process.env.UPLOAD_DIR || "uploads";
app.use("/" + UPLOAD_DIR, express.static(path.join(__dirname, "..", UPLOAD_DIR)));

app.use("/api/auth", authRoutes);
app.use("/api/parents", parentRoutes);
app.use("/api/children", childRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/users", userRoutes);


app.get("/", (req, res) => res.send("Creche API running"));

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);
socketServer(server);
connectDB(process.env.MONGODB_URI || "mongodb://localhost:27017/crechedb")
  .then(() => {
    server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  })
  .catch(err => {
    console.error("Failed to connect to DB", err);
  });
