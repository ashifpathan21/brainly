import mongoose, { MongooseError } from "mongoose";
import { config } from "dotenv";
config();
const MONGOURI = process.env.MONGOURI;

export const dbConnect = async () => {
    try {
        //@ts-ignore
        await mongoose.connect(MONGOURI);
        console.log("Successfully Connected to Database") ;
    } catch (error) {
        console.log("Database Connection Error");
        console.log(error)
    }
}