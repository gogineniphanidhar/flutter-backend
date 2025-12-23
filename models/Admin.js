const mongoose = require("mongoose");

const loginSchema = new mongoose.Schema({
  email: String,
  password: String
}, { collection: "login" }); // 👈 CORRECT COLLECTION

module.exports = mongoose.model("Login", loginSchema);
