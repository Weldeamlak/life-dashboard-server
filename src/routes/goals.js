const express = require("express");
const auth = require("../middlewares/auth");
const Goal = require("../models/Goal");
const asyncHandler = require("../utils/asyncHandler");
const validate = require("../middlewares/validate");
const {
  createGoalSchema,
  updateGoalSchema,
  goalIdParamSchema,
  listGoalsQuerySchema,
} = require("../utils/schemas");

const router = express.Router();

router.get(
  "/",
  auth,
  validate(listGoalsQuerySchema),
  asyncHandler(async (req, res) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const filter = { userId: req.userId };

    const [items, total] = await Promise.all([
      Goal.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Goal.countDocuments(filter),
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
  validate(createGoalSchema),
  asyncHandler(async (req, res) => {
    const { title, description = "" } = req.body;
    const item = await Goal.create({ userId: req.userId, title, description });
    res.status(201).json({ item });
  })
);

router.get(
  "/:id",
  auth,
  validate(goalIdParamSchema),
  asyncHandler(async (req, res) => {
    const item = await Goal.findOne({ _id: req.params.id, userId: req.userId });
    if (!item) return res.status(404).json({ message: "Goal not found" });
    res.json({ item });
  })
);

router.patch(
  "/:id",
  auth,
  validate(updateGoalSchema),
  asyncHandler(async (req, res) => {
    const item = await Goal.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { $set: req.body },
      { new: true }
    );
    if (!item) return res.status(404).json({ message: "Goal not found" });
    res.json({ item });
  })
);

router.delete(
  "/:id",
  auth,
  validate(goalIdParamSchema),
  asyncHandler(async (req, res) => {
    const item = await Goal.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!item) return res.status(404).json({ message: "Goal not found" });
    res.json({ message: "Deleted" });
  })
);

module.exports = router;
