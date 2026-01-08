import express from "express";
import { sendMessage, getConversation, getLatestForUser } from "../controllers/chatController.js";
import { protect } from "../middlewares/auth.js";
const router = express.Router();

router.post("/send", protect, sendMessage);
router.get("/conv/:userA/:userB", protect, getConversation);
router.get("/latest/:userId", protect, getLatestForUser);

export default router;
