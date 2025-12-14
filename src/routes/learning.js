const express = require("express");
const auth = require("../middlewares/auth");
const LearningResource = require("../models/LearningResource");
const asyncHandler = require("../utils/asyncHandler");
const validate = require("../middlewares/validate");
const {
  createLearningSchema,
  updateLearningSchema,
  learningIdParamSchema,
  listLearningQuerySchema,
} = require("../utils/schemas");

const router = express.Router();

router.get(
  "/",
  auth,
  validate(listLearningQuerySchema),
  asyncHandler(async (req, res) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const filter = { userId: req.userId };

    const [items, total] = await Promise.all([
      LearningResource.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      LearningResource.countDocuments(filter),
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
  validate(createLearningSchema),
  asyncHandler(async (req, res) => {
    const { title, url, provider = "", tags = [] } = req.body;
    const item = await LearningResource.create({
      userId: req.userId,
      title,
      url,
      provider,
      tags,
    });
    res.status(201).json({ item });
  })
);

router.get(
  "/:id",
  auth,
  validate(learningIdParamSchema),
  asyncHandler(async (req, res) => {
    const item = await LearningResource.findOne({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!item)
      return res.status(404).json({ message: "Learning resource not found" });
    res.json({ item });
  })
);

router.patch(
  "/:id",
  auth,
  validate(updateLearningSchema),
  asyncHandler(async (req, res) => {
    const item = await LearningResource.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { $set: req.body },
      { new: true }
    );
    if (!item)
      return res.status(404).json({ message: "Learning resource not found" });
    res.json({ item });
  })
);

router.delete(
  "/:id",
  auth,
  validate(learningIdParamSchema),
  asyncHandler(async (req, res) => {
    const item = await LearningResource.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!item)
      return res.status(404).json({ message: "Learning resource not found" });
    res.json({ message: "Deleted" });
  })
);

module.exports = router;
