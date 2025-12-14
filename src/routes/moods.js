const express = require("express");
const auth = require("../middlewares/auth");
const Mood = require("../models/Mood");
const asyncHandler = require("../utils/asyncHandler");
const validate = require("../middlewares/validate");
const {
  createMoodSchema,
  updateMoodSchema,
  moodIdParamSchema,
  listMoodsQuerySchema,
} = require("../utils/schemas");

const router = express.Router();

router.get(
  "/",
  auth,
  validate(listMoodsQuerySchema),
  asyncHandler(async (req, res) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const filter = { userId: req.userId };

    const [items, total] = await Promise.all([
      Mood.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Mood.countDocuments(filter),
    ]);

    res.json({
      items,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    });
  })
);

router.post(
  "/",
  auth,
  validate(createMoodSchema),
  asyncHandler(async (req, res) => {
    const { score, note = "", tags = [] } = req.body;
    const item = await Mood.create({ userId: req.userId, score, note, tags });
    res.status(201).json({ item });
  })
);

router.get(
  "/:id",
  auth,
  validate(moodIdParamSchema),
  asyncHandler(async (req, res) => {
    const item = await Mood.findOne({ _id: req.params.id, userId: req.userId });
    if (!item) return res.status(404).json({ message: "Mood not found" });
    res.json({ item });
  })
);

router.patch(
  "/:id",
  auth,
  validate(updateMoodSchema),
  asyncHandler(async (req, res) => {
    const item = await Mood.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { $set: req.body },
      { new: true }
    );
    if (!item) return res.status(404).json({ message: "Mood not found" });
    res.json({ item });
  })
);

router.delete(
  "/:id",
  auth,
  validate(moodIdParamSchema),
  asyncHandler(async (req, res) => {
    const item = await Mood.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!item) return res.status(404).json({ message: "Mood not found" });
    res.json({ message: "Deleted" });
  })
);

module.exports = router;
