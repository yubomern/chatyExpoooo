import express from "express";
import {
  createChild, getChildren, getChild, updateChild, deleteChild, gameClassificationForChild,childActivity
} from "../controllers/childController.js";
import { upload } from "../middlewares/upload.js";
import { protect, authorizeRoles } from "../middlewares/auth.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("educator"), upload.single("imagePic"), createChild);
router.get("/", protect, getChildren);
router.get("/:id", protect, getChild);
router.put("/:id", protect, upload.single("imagePic"), updateChild);
router.delete("/:id", protect, authorizeRoles("educator"), deleteChild);
router.get("/:id/activity", protect, childActivity);

router.post("/classify/game", protect, gameClassificationForChild);

export default router;
