import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";

const JWT_SECRET = process.env.JWT_SECRET

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(" ")[1];
    try {
        if (!token)
            return res.status(400).json({
                success: false,
                message: "Token is Missing"
            })

        // @ts-ignore
        const decoded = jwt.verify(token, JWT_SECRET);
        if (!decoded) {
            return res.status(400).json({
                success: false,
                message: "Invalid Token"
            })
        }
        // @ts-ignore
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}