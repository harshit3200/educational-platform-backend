
import express from "express";
const router = express.Router();

import { createUser, loginUser } from "../controller/userController.js";
import authMiddleware from "../../auth/authMiddleware.js";

// Public routes
router.post("/register", createUser);  
router.post("/login", loginUser);      

// 🔒 Protected route
router.get("/protected", authMiddleware, (req, res) => {
  res.json({
    message: `Hello ${req.user.name}, you're authenticated! `,
    user: req.user
  });
});

export default router;
