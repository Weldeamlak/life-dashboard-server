const mongoose = require("mongoose");

const learningResourceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: { type: String, required: true },
    url: { type: String, required: true },
    provider: { type: String, default: "" },
    tags: { type: [String], default: [] },
    totalMinutes: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("LearningResource", learningResourceSchema);



