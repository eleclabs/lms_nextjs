import mongoose from "mongoose";

export async function dbConnect(){
    if (mongoose.connection.readyState >= 1) {
        return mongoose.connection;
    }

    try {
        const conn = await mongoose.connect(String(process.env.MONGODB_CONNECTION_STRING));
        return conn;
    } catch (error) {
        console.log(error)
    }
}
