import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
export const mongoClient = () => {
    const uri = process.env.MONGO_URI;
    mongoose
        .connect(uri)
        .then(() => {
            console.log("Mongodb connected.");
        })
        .catch((err) => {
            console.log("Database Error : ", err);
        });
};
