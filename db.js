
const mongoose = require("mongoose");

let isConnected = false;

const connectDB = async () => {
    if (isConnected && mongoose.connection.readyState === 1) {
        return;
    }

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not configured");
    }

    try {
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: "buyKaro",
            serverSelectionTimeoutMS: 10000
        });

        isConnected = mongoose.connection.readyState === 1;

        console.log("MongoDB Connected");
    } catch (error) {
        isConnected = false;
        console.error("MongoDB connection error:", error.message);
        throw error;
    }
};

module.exports = connectDB;