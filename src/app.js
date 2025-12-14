const express = require("express");
const cors = require("cors");

const healthRoutes = require("./routes/health");
const authRoutes = require("./routes/auth");
const moodRoutes = require("./routes/moods");
const habitRoutes = require("./routes/habits");
const learningRoutes = require("./routes/learning");
const journalRoutes = require("./routes/journal");
const goalRoutes = require("./routes/goals");
const docsRoutes = require("./routes/docs");
const errorHandler = require("./middlewares/error");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes); // ✅ this is critical
app.use("/api/moods", moodRoutes);
app.use("/api/habits", habitRoutes);
app.use("/api/learning", learningRoutes);
app.use("/api/journal", journalRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/docs", docsRoutes);

// Error handler (must be after routes)
app.use(errorHandler);

module.exports = app;
