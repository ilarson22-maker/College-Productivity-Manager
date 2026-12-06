const express = require("express");
const cors = require("cors");
const path = require("path");

// Load environment variables from the server folder.
require("dotenv").config({
    path: path.resolve(__dirname, "../.env")
});

// Import assignment routes and model.
const assignmentRoutes = require("./routes/assignmentRoutes");
const assignmentModel = require("./models/assignmentModel");

const app = express();
const PORT = process.env.PORT || 3000;

// Track database table initialization.
let tableInitialization;

const ensureAssignmentTable = async () => {
    if (!tableInitialization) {
        tableInitialization = assignmentModel.createAssignmentTable();
    }

    await tableInitialization;
};

// Middleware
app.use(cors());
app.use(express.json());

// Main API route
app.get("/", (req, res) => {
    res.send("College Productivity Manager API is running!");
});

// Make sure the assignments table exists before handling API requests.
app.use("/api/assignments", async (req, res, next) => {
    try {
        await ensureAssignmentTable();
        next();
    } catch (error) {
        console.error("Unable to initialize assignments table:", error.message);
        res.status(500).json({ message: error.message });
    }
});

// Assignment routes
app.use("/api/assignments", assignmentRoutes);

// Start server for local development.
const startServer = async () => {
    try {
        await ensureAssignmentTable();

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Unable to start server:", error.message);
    }
};

// Export app for Vercel and integration testing.
module.exports = app;

// Only start the server when this file is run directly.
if (require.main === module) {
    startServer();
}