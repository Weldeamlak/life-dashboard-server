const express = require("express");
const auth = require("../middlewares/auth");
const Habit = require("../models/Habit");
const asyncHandler = require("../utils/asyncHandler");
const validate = require("../middlewares/validate");
const {
  createHabitSchema,
  updateHabitSchema,
  habitIdParamSchema,
  listHabitsQuerySchema,
} = require("../utils/schemas");

const router = express.Router();

router.get(
  "/",
  auth,
  validate(listHabitsQuerySchema),
  asyncHandler(async (req, res) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const filter = { userId: req.userId };

    const [items, total] = await Promise.all([
      Habit.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Habit.countDocuments(filter),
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
  validate(createHabitSchema),
  asyncHandler(async (req, res) => {
    const {
      name,
      description = "",
      frequency = "daily",
      target = 1,
    } = req.body;
    const item = await Habit.create({
      userId: req.userId,
      name,
      description,
      frequency,
      target,
    });
    res.status(201).json({ item });
  })
);

router.get(
  "/:id",
  auth,
  validate(habitIdParamSchema),
  asyncHandler(async (req, res) => {
    const item = await Habit.findOne({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!item) return res.status(404).json({ message: "Habit not found" });
    res.json({ item });
  })
);

router.patch(
  "/:id",
  auth,
  validate(updateHabitSchema),
  asyncHandler(async (req, res) => {
    const item = await Habit.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { $set: req.body },
      { new: true }
    );
    if (!item) return res.status(404).json({ message: "Habit not found" });
    res.json({ item });
  })
);

router.delete(
  "/:id",
  auth,
  validate(habitIdParamSchema),
  asyncHandler(async (req, res) => {
    const item = await Habit.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!item) return res.status(404).json({ message: "Habit not found" });
    res.json({ message: "Deleted" });
  })
);

module.exports = router;
