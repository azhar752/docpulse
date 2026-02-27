// path: backend/models/User.js
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // Nayi fields jo video mein hain
    phone: { type: String, default: "" },
    gender: { type: String, default: "" },
    bloodGroup: { type: String, default: "" },
    city: { type: String, default: "" },
    address: { type: String, default: "" },
    image: { type: String, default: "" }, // Profile photo ke liye
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", UserSchema);
