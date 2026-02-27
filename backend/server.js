const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());

// ✅ 1. Photo upload ke liye limit badhayi (Iske bina photo save nahi hogi)
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully!"))
  .catch((err) => console.log("❌ DB Connection Error:", err));

// Routes
app.use("/api/auth", require("./routes/auth.js"));
app.use("/api/doctors", require("./routes/doctorRoutes.js"));
app.use("/api/bookings", require("./routes/bookingRoutes.js"));
// Default Route
app.get("/", (req, res) => {
  res.send("Medical API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server started on port ${PORT}`));
