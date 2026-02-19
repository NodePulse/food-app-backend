import { Request, Response, NextFunction } from "express";
import { getUserById } from "../../services/userService";
import { getSessionByToken } from "../../services/sessionService";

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

    const session = await getSessionByToken(token);
    if (!session) {
      res.status(401).json({ error: "Invalid or expired session" });
      return;
    }

    const now = new Date();
    if (new Date(session.expiresAt) < now) {
      // session expired
      res.status(401).json({ error: "Session expired" });
      return;
    }

    const userId = session.userId;
    const user = await getUserById(userId);
    if (!user) {
      res.status(401).json({ error: "User not found" });
      return;
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: "Authentication failed" });
  }
};

export default authMiddleware;
