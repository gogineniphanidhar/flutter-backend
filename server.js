const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Connect DB
connectDB();

app.use(cors());
app.use(express.json());

// TEST API
app.get("/", (req, res) => {
  res.send("Backend running");
});

// Example API (Admin)
const Admin = require("./models/Admin");

app.post("/api/admin", async (req, res) => {
  try {
    const admin = new Admin(req.body);
    await admin.save(); // 🔥 AUTO INSERT
    res.json({ message: "Admin saved" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
