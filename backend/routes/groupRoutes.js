import express from "express";
import { createGroup, getGroups } from "../controllers/groupController.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Protected route for group creation
router.post("/create", protectRoute, createGroup);

// 🆕 Get all groups of current user
router.get("/my-groups", protectRoute, getGroups);

export default router;
