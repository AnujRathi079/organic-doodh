import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  registerUser,
  loginUser,
  getUserProfile
} from "../controllers/authController.js";

const router = express.Router();

// Test Route
router.get("/test", (req, res) => {
  res.json({
    message: "Auth Route Working"
  });
});

// Register User
router.post(
  "/register",
  registerUser
);

// Login User
router.post(
  "/login",
  loginUser
);

// Protected Profile Route
router.get(
  "/profile",
  protect,
  getUserProfile
);

export default router;