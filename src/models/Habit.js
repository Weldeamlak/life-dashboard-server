const mongoose = require("mongoose");

const habitSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: { type: String, required: true },
    description: { type: String, default: "" },
    frequency: {
      type: String,
      enum: ["daily", "weekly", "monthly"],
      default: "daily",
    },
    target: { type: Number, default: 1 },
    color: { type: String, default: "from-blue-500 to-purple-500" },
    lastCheckedAt: { type: Date },
    streak: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Habit", habitSchema);
