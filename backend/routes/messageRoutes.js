import express from "express";
const router = express.Router();

import { protectRoute } from "../middleware/authMiddleware.js";
import { sendMessage, getMessages } from "../controllers/messageController.js";
// import { getMessages } from "../controllers/messageController.js";

// ✅ Secure Message Send Route
router.post("/send", protectRoute, sendMessage);

// ✅ Get messages between current user & selected user
router.get("/:userId", protectRoute, getMessages);

export default router;
