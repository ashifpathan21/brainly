import express from "express";
import type { Request, Response } from "express";
import { authValidator } from "../middlewares/schemaValidator.js";
import { login, signup } from "../controllers/auth.js";
const router = express.Router();

router.post('/signup', authValidator, signup)


router.post('/login', authValidator, login);
export default router;
