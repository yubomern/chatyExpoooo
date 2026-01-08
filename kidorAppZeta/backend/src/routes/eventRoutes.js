import express from "express";
import { createEvent, getEvents, getEvent, updateEvent, deleteEvent } from "../controllers/eventController.js";
import { protect, authorizeRoles } from "../middlewares/auth.js";

const router = express.Router();

// protect for create/update/delete (educator)
router.post("/", protect, authorizeRoles("educator","admin"), createEvent);
router.get("/", protect, getEvents);
router.get("/:id", protect, getEvent);
router.put("/:id", protect, authorizeRoles("educator","admin"), updateEvent);
router.delete("/:id", protect, authorizeRoles("educator","admin"), deleteEvent);

export default router;
