// backend/src/middleware/rbac.ts
import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth";

export function requireRoles(...roles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
}