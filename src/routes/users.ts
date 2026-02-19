import express from "express";
import { register, login, logout } from "../controllers/userController";
import { authMiddleware } from "../common/middleware";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", authMiddleware, logout);

export default router;
