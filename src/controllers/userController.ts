import { Request, Response } from "express";
import crypto from "crypto";
import { createUser, getUserByEmail } from "../services/userService";
import {
  createSession,
  getSessionByToken,
  deleteSessionById,
} from "../services/sessionService";
import { sendSuccess, sendError } from "../common/utils/responseHandler";
// session-based auth: token blacklist is no longer used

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

    // create server-side session (opaque token)
    const ttlDays = parseInt(process.env.SESSION_TTL_DAYS || "7", 10);
    const ttlSeconds = ttlDays * 24 * 60 * 60;
    const { token } = await createSession((user as any).$id, ttlSeconds);

    return sendSuccess(
      res,
      {
        user: userWithoutPassword,
        token,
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

    const session = await getSessionByToken(token);
    if (!session) {
      return sendSuccess(res, null, "Already logged out", 200);
    }

    await deleteSessionById(session.$id as string);
    return sendSuccess(res, null, "Logged out successfully", 200);
  } catch (err) {
    return sendError(res, err as Error);
  }
};
