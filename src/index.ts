import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import { config } from 'dotenv';
import AuthRoutes from "./routes/auth.js"
import { dbConnect } from './utils/dbConnect.js';
config();
dbConnect();


const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

app.use("/api/v1/auth", AuthRoutes);

app.get('/', (req: Request, res: Response) => {
    res.send('Welcome to the Backend Server!');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
