const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
    required: true,
  },
  doctorName: String,
  clinicName: String,
  clinicLocation: String,
  patientName: { type: String, required: true },
  patientPhone: { type: String, required: true },
  patientEmail: String,
  selectedSlot: { type: String, required: true },
  bookingFee: { type: Number, required: true },
  status: { type: String, default: "Pending" },
  createdAt: { type: Date, default: Date.now },
});

// Model check
const Booking =
  mongoose.models.Booking || mongoose.model("Booking", bookingSchema);

// 1. Create Booking
router.post("/", async (req, res) => {
  try {
    const newBooking = new Booking(req.body);
    await newBooking.save();
    res.status(201).json({ message: "Booking Success!", data: newBooking });
  } catch (err) {
    res.status(400).json({ message: "Booking Failed", error: err.message });
  }
});

// ✅ 2. GET ALL BOOKINGS (With 24hr Auto-Delete Logic)
router.get("/", async (req, res) => {
  try {
    // 24 ghante pehle ka time calculate karein
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    // Auto-Delete: Pending bookings jo 24hr se purani hain
    await Booking.deleteMany({
      status: "Pending",
      createdAt: { $lt: twentyFourHoursAgo },
    });

    // Bachi hui bookings fetch karein
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ 3. UPDATE STATUS (Confirm Booking)
router.put("/:id", async (req, res) => {
  try {
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: "Confirmed" }, // Status ko Confirm pe set karein
      { new: true },
    );
    res.json(updatedBooking);
  } catch (err) {
    res.status(400).json({ message: "Update Failed", error: err.message });
  }
});

// ✅ 4. DELETE BOOKING (Manually)
router.delete("/:id", async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: "Booking Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ message: "Delete Failed", error: err.message });
  }
});

module.exports = router;
