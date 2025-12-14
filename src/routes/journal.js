const express = require("express");
const auth = require("../middlewares/auth");
const JournalEntry = require("../models/JournalEntry");
const asyncHandler = require("../utils/asyncHandler");
const validate = require("../middlewares/validate");
const {
  createJournalSchema,
  updateJournalSchema,
  journalIdParamSchema,
  listJournalQuerySchema,
} = require("../utils/schemas");

const router = express.Router();

router.get(
  "/",
  auth,
  validate(listJournalQuerySchema),
  asyncHandler(async (req, res) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const filter = { userId: req.userId, isDeleted: false };

    const [items, total] = await Promise.all([
      JournalEntry.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      JournalEntry.countDocuments(filter),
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
  validate(createJournalSchema),
  asyncHandler(async (req, res) => {
    const { title = "", content, tags = [], isPrivate = true } = req.body;
    const item = await JournalEntry.create({
      userId: req.userId,
      title,
      content,
      tags,
      isPrivate,
    });
    res.status(201).json({ item });
  })
);

router.get(
  "/:id",
  auth,
  validate(journalIdParamSchema),
  asyncHandler(async (req, res) => {
    const item = await JournalEntry.findOne({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!item || item.isDeleted)
      return res.status(404).json({ message: "Journal entry not found" });
    res.json({ item });
  })
);

router.patch(
  "/:id",
  auth,
  validate(updateJournalSchema),
  asyncHandler(async (req, res) => {
    const item = await JournalEntry.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { $set: req.body },
      { new: true }
    );
    if (!item)
      return res.status(404).json({ message: "Journal entry not found" });
    res.json({ item });
  })
);

router.delete(
  "/:id",
  auth,
  validate(journalIdParamSchema),
  asyncHandler(async (req, res) => {
    const item = await JournalEntry.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { $set: { isDeleted: true, deletedAt: new Date() } },
      { new: true }
    );
    if (!item)
      return res.status(404).json({ message: "Journal entry not found" });
    res.json({ message: "Deleted" });
  })
);

module.exports = router;
