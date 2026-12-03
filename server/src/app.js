
import "dotenv/config";
import express from "express";
import connectdb from "./config/db.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

// Middleware
app.use(express.json({ limit: "16kb" }));

// Routes
app.use("/api/user", userRoutes);

// Health Check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is working fine"
    });
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.originalUrl} not found`
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
});

// Start Server
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectdb();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
};

startServer();
