import express from "express";
import { askQuizBot } from "../controllers/quizController.js";
import { protect } from "../middlewares/auth.js";
const router = express.Router();

router.post("/ask", protect, askQuizBot);

export default router;
