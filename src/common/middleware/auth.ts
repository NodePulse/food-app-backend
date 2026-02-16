import { Request, Response, NextFunction } from "express";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(401).json({ error: "No token provided" });
      return;
    }
    // TODO: Verify token with Appwrite or JWT
    next();
  } catch (error) {
    res.status(401).json({ error: "Authentication failed" });
  }
};

export default authMiddleware;
