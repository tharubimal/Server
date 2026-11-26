import mongoose from "mongoose";

const connectDatabase = (DB_URL: string) => {
    mongoose.connect(DB_URL)
        .then(() => {
            console.log("Database connected successfully");
        })
        .catch((error) => {
            console.log("Database connection failed", error);
        })
};

export default connectDatabase;