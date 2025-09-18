import mongoose from "mongoose";
import "dotenv/config";

// Use the DB variable properly
const DB = process.env.DB ;

const db = async () => {
    try {
        const connect = await mongoose.connect(DB);  // 👈 use DB here, not 'DB'
        console.log("✅ MongoDB is connected successfully.");
    } catch (error) {
        console.log("❌ Error connecting to MongoDB:", error.message);
    }
};

export default db;
