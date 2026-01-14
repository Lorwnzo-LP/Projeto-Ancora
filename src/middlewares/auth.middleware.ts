import { Request, Response, NextFunction } from "express";
import { verifyToken } from "@/shared/utils/jwt";

interface TokenPayload {
    id: string;
    role: string;
    iat: number;
    exp: number;
}

export default function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: "token not provided" })
    }

    const [, token] = authHeader.split(" ");

    try {
        const decoded = verifyToken(token) as TokenPayload;

        req.user = {
            id: decoded.id,
            role: decoded.role
        }

        return next();
    } catch {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}