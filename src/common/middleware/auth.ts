import { Request, Response, NextFunction } from "express";
import { getUserByEmail } from "../../services/userService";
import { isBlacklisted } from "../auth/tokenBlacklist";

interface AuthenticatedRequest extends Request {
  user?: any;
}

export const authMiddleware = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json({ error: "No token provided" });
      return;
    }

    if (isBlacklisted(token)) {
      res.status(401).json({ error: "Token is blacklisted" });
      return;
    }

    // Decode the token (base64 encoded email)
    const email = Buffer.from(token, "base64").toString("utf-8");

    const user = await getUserByEmail(email);
    if (!user) {
      res.status(401).json({ error: "Invalid token" });
      return;
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: "Authentication failed" });
  }
};

export default authMiddleware;
