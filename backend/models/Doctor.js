const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specialty: { type: String, required: true }, // Dashboard dropdown se aayega
    experience: { type: String, required: true },
    fees: { type: String, required: true },
    age: { type: Number, required: true },
    location: { type: String, required: true }, // Doda City, Bhaderwah, etc.
    address: { type: String, required: true }, // Clinic Name
    about: { type: String },
    education: { type: String },
    timings: { type: String },
    img: { type: String, default: "https://via.placeholder.com/150" },
    mapLink: { type: String }, // Isse click par map khulega
    available: { type: Boolean, default: true },

    verified: { type: Boolean, default: true },
    storyCount: { type: Number, default: 0 },

    // ✅ Slots ko default empty array de rahe hain taaki frontend crash na ho
    slots: {
      today: {
        type: [String],
        default: ["10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM"],
      },
      tomorrow: {
        type: [String],
        default: ["09:00 AM", "11:00 AM", "01:00 PM", "03:00 PM"],
      },
    },

    patientStories: [
      {
        patientName: { type: String },
        comment: { type: String },
        timeAgo: { type: String },
        recommend: { type: Boolean, default: true },
      },
    ],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Doctor", DoctorSchema);
