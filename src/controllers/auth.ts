import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import type { Request, Response } from "express";
import userModel from "../models/userModel.js";
import { config } from "dotenv";



config();

const JWT_SECRET = process.env.JWT_SECRET

export const signup = async (req: Request, res: Response) => {
    const { username, password } = req.body;
    try {
        const exist = await userModel.findOne({ username: username });
        if (exist) {
            return res.status(403).json({
                success: false,
                message: "Username already Exist"
            })
        }
        const hashpass = await bcrypt.hash(password, 20);
        const user = await userModel.create({
            username,
            password: hashpass,
            contents: []
        })
        // @ts-ignore
        const token = jwt.sign(username, JWT_SECRET);
        return res.status(200).json({
            success: true,
            message: "User created Successfully",
            token: token
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error
        })
    }
}


export const login = async (req: Request, res: Response) => {
    const { username, password } = req.body;
    try {
        const user = await userModel.findOne({ username: username });
        if (!user) {
            return res.status(403).json({
                success: false,
                message: "Invalid Credentials"
            })
        }
        const isCorrect = await bcrypt.compare(password, user.password);
        user.password = "";
        if (isCorrect) {
            // @ts-ignore
            const token = jwt.sign(user.username, JWT_SECRET);
            return res.status(200).json({
                success: true,
                message: "User Logged In",
                token: token,
                data: user
            })

        } else {
            return res.status(403).json({
                success: false,
                message: "Invalid Credentials"
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error
        })
    }
}