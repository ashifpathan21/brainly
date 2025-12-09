import type { NextFunction, Request, Response } from "express";
import zod, { ZodError } from "zod";


const authSchema = zod.object({
    username: zod.string().min(3, "Username must be at least 3 characters long").max(10, "Username must be at most 10 characters long"),
    password: zod.string().min(6, "Password must be at least 6 characters long").max(8, "Password must be at most 8 characters long")
});

export const authValidator = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = authSchema.parse(req.body);
        next();
    } catch (e) {
        if (e instanceof ZodError)
            res.status(400).json({
                success: false,
                message: e.issues.map((issue) => issue.message)
            })
    }
} 