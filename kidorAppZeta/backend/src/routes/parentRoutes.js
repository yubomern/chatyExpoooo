import express from "express";
import { createParent, getParents, assignChildToParent } from "../controllers/parentController.js";
import { upload } from "../middlewares/upload.js";
import { protect, authorizeRoles } from "../middlewares/auth.js";

const router = express.Router();

router.post("/", upload.single("imageProfile"), createParent); // create parent
router.get("/", protect, authorizeRoles("educator"), getParents); // only educators can list parents
router.post("/assign-child", protect, authorizeRoles("educator"), assignChildToParent);

export default router;
