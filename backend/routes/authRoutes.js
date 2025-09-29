import express from "express";
import { login, signup } from "../controllers/authController.js";

const router = express.Router();

// ✅ POST /api/auth/signup
router.post("/signup", signup);
router.post("/login", login); // ✅ New Login Route

export default router;
