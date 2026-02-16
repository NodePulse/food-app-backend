import { Request, Response } from "express";
import crypto from "crypto";
import { createUser, getUserByEmail } from "../services/userService";
import { sendSuccess, sendError } from "../common/utils/responseHandler";
import { addToBlacklist, isBlacklisted } from "../common/auth/tokenBlacklist";

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, confirmPassword, role } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      return sendError(
        res,
        "Missing required fields: name, email, password",
        400,
        "Validation Error",
      );
    }

    if (password !== confirmPassword) {
      return sendError(res, "Passwords do not match", 400, "Validation Error");
    }

    const salt = crypto.randomBytes(16).toString("hex");
    const hash = crypto.scryptSync(password, salt, 64).toString("hex");

    const now = new Date().toISOString();
    const payload = {
      name,
      email,
      passwordHash: hash,
      salt,
      role: role || "CUSTOMER",
    } as any;

    const created = await createUser(payload);
    return sendSuccess(res, created, "User registered", 201);
  } catch (err) {
    return sendError(res, err as Error);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendError(
        res,
        "Missing required fields: email, password",
        400,
        "Validation Error",
      );
    }

    const user = await getUserByEmail(email);
    if (!user) {
      return sendError(res, "Invalid email or password", 401, "Unauthorized");
    }

    const salt = (user as any).salt;
    const storedHash = (user as any).passwordHash;
    const hash = crypto.scryptSync(password, salt, 64).toString("hex");

    if (hash !== storedHash) {
      return sendError(res, "Invalid email or password", 401, "Unauthorized");
    }

    const { passwordHash, salt: _, ...userWithoutPassword } = user as any;

    return sendSuccess(
      res,
      {
        user: userWithoutPassword,
        token: Buffer.from(email).toString("base64"),
      },
      "Login successful",
      200,
    );
  } catch (err) {
    return sendError(res, err as Error);
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    // Expect token in Authorization header as `Bearer <token>` or in body.token
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : (req.body && req.body.token) || null;

    if (!token) {
      return sendError(res, "No token provided", 400, "Validation Error");
    }

    if (isBlacklisted(token)) {
      return sendSuccess(res, null, "Already logged out", 200);
    }

    addToBlacklist(token);
    return sendSuccess(res, null, "Logged out successfully", 200);
  } catch (err) {
    return sendError(res, err as Error);
  }
};
