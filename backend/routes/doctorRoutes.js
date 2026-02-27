const express = require("express");
const router = express.Router();
const Doctor = require("../models/Doctor.js");

// --- 1. GET ALL DOCTORS (With Filters) ---
router.get(["/", "/all"], async (req, res) => {
  try {
    const { specialty, location } = req.query;
    let query = {};

    if (specialty && specialty !== "") {
      query.specialty = { $regex: new RegExp(`^${specialty.trim()}$`, "i") };
    }

    if (location && location !== "") {
      query.location = { $regex: new RegExp(`^${location.trim()}$`, "i") };
    }

    const doctors = await Doctor.find(query);
    res.json(doctors);
  } catch (err) {
    console.error("❌ Error fetching doctors:", err);
    res.status(500).json({ message: "Internal Server Error: " + err.message });
  }
});

// --- 2. ADD NEW DOCTOR ---
router.post("/add", async (req, res) => {
  try {
    const newDoctor = new Doctor(req.body);
    const savedDoctor = await newDoctor.save();
    res.status(201).json(savedDoctor);
  } catch (err) {
    console.error("❌ Error adding doctor:", err);
    res.status(400).json({ message: "Error saving doctor: " + err.message });
  }
});

// --- 3. DELETE DOCTOR ---
router.delete("/:id", async (req, res) => {
  try {
    const deletedDoctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!deletedDoctor)
      return res.status(404).json({ message: "Doctor not found" });
    res.json({ message: "Doctor deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server Error: Could not delete" });
  }
});

// --- 4. UPDATE DOCTOR (Ab ye frontend ke sath perfectly match karega) ---
router.put("/:id", async (req, res) => {
  try {
    const updatedDoctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      { $set: req.body }, // Body ka saara data update karne ke liye
      { new: true }, // Response mein updated data bhejne ke liye
    );
    if (!updatedDoctor)
      return res.status(404).json({ message: "Doctor not found" });

    console.log("✅ Doctor Updated:", updatedDoctor.name);
    res.json(updatedDoctor);
  } catch (err) {
    console.error("❌ Update Error:", err);
    res.status(400).json({ message: "Error updating: " + err.message });
  }
});

// --- 5. GET SINGLE DOCTOR DETAILS ---
router.get("/:id", async (req, res) => {
  try {
    if (req.params.id === "all") return;
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    res.json(doctor);
  } catch (err) {
    console.error("❌ Error fetching ID:", err);
    res.status(500).json({ message: "Server Error: Doctor detail not found" });
  }
});

module.exports = router;
