import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";


export interface AuthRequest extends Request { supplierId?: number }
export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;


    if (!authHeader) {
      return res.status(401).json({ message: "token required" });
    }

    const token = authHeader.split(" ")[1];

    try {
      const decoded = jwt.verify(token, "secretkey") as { id: number };
      req.supplierId = decoded.id;
      next();
    } catch (error) {
      return res.status(401).json({ message: "invalid token" });
    }

}

