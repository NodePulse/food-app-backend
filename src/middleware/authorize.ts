import { Request, Response, NextFunction } from "express";

interface AuthenticatedRequest extends Request {
  user?: {
    $id: string;
    email: string;
    name: string;
    role?: string;
  };
}

export const authorize = (...allowedRoles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      const user = req.user;

      if (!user) {
        res.status(401).json({ error: "Authentication required" });
        return;
      }

      if (!allowedRoles.includes(user.role || "CUSTOMER")) {
        res.status(403).json({ error: "Insufficient permissions" });
        return;
      }

      next();
    } catch (error) {
      res.status(500).json({ error: "Authorization failed" });
    }
  };
};

export default authorize;
