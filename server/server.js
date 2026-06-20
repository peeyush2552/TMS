const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const courseRoutes = require("./routes/courseRoutes");
const calendarRoutes = require("./routes/calendarRoutes");
const batchRoutes = require("./routes/batchRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");

dotenv.config();

connectDB();

const app = express();

// CORS Configuration
const corsOptions = {
  origin: process.env.FRONTEND_URL || "http://localhost:4200",
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/users", require("./routes/userRoutes"));

app.use("/api/courses", courseRoutes);

app.use("/api/calendars", calendarRoutes);

app.use("/api/batches", batchRoutes);

app.use("/api/enrollments", enrollmentRoutes);

app.get("/", (req, res) => {
  res.send("Training Management System API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});

// Export for Vercel
module.exports = app;