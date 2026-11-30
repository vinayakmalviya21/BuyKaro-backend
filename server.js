require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const MainRouter = require("./routes/main.route");

const app = express();

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// Root health check endpoint
app.get("/", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "BuyKaro backend is running!"
    });
});

// API health check endpoint
app.get("/api", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "BuyKaro API is running!"
    });
});

// Connect to MongoDB before processing API requests
app.use("/api", async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
});

app.use("/api", MainRouter);

// 404 handler for unmatched routes
app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: `Route ${req.originalUrl} not found on this server`
    });
});

// Central error handler
app.use((err, req, res, next) => {
    console.error("API Error:", err);

    res.status(err.status || 500).json({
        status: "error",
        message: err.message || "Internal Server Error"
    });
});

if (require.main === module) {
    const PORT = process.env.PORT || 5000;

    connectDB()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`Server running on port ${PORT}`);
            });
        })
        .catch((error) => {
            console.error("Failed to start server:", error);
            process.exit(1);
        });
}

module.exports = app;
