
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const MainRouter = require("./routes/main.route");

const app = express();

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"]
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "BuyKaro backend is running!"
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

// Central error handler
app.use((err, req, res, next) => {
    console.error("API Error:", err);

    res.status(500).json({
        message: "Internal Server Error"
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
} else {
    module.exports = app;
}
