const Joi = require("joi");

const email = Joi.string().email().max(254).required();
const password = Joi.string().min(8).max(128).required();
const name = Joi.string().min(1).max(100).allow("");

const registerSchema = Joi.object({
  body: Joi.object({
    email,
    password,
    name,
  }),
});

const loginSchema = Joi.object({
  body: Joi.object({
    email,
    password,
  }),
});

const createMoodSchema = Joi.object({
  body: Joi.object({
    score: Joi.number().integer().min(1).max(5).required(),
    note: Joi.string().allow("").max(1000).optional(),
    tags: Joi.array().items(Joi.string().max(50)).default([]),
  }),
});

const updateMoodSchema = Joi.object({
  params: Joi.object({ id: Joi.string().length(24).hex().required() }),
  body: Joi.object({
    score: Joi.number().integer().min(1).max(5).optional(),
    note: Joi.string().allow("").max(1000).optional(),
    tags: Joi.array().items(Joi.string().max(50)).optional(),
  }).min(1),
});

const moodIdParamSchema = Joi.object({
  params: Joi.object({ id: Joi.string().length(24).hex().required() }),
});

const listMoodsQuerySchema = Joi.object({
  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
  }),
});

module.exports = {
  registerSchema,
  loginSchema,
  createMoodSchema,
  updateMoodSchema,
  moodIdParamSchema,
  listMoodsQuerySchema,
};

// Habits
const createHabitSchema = Joi.object({
  body: Joi.object({
    name: Joi.string().min(1).max(200).required(),
    description: Joi.string().allow("").max(1000).optional(),
    frequency: Joi.string()
      .valid("daily", "weekly", "monthly")
      .default("daily"),
    target: Joi.number().integer().min(1).default(1),
  }),
});

const updateHabitSchema = Joi.object({
  params: Joi.object({ id: Joi.string().length(24).hex().required() }),
  body: Joi.object({
    name: Joi.string().min(1).max(200).optional(),
    description: Joi.string().allow("").max(1000).optional(),
    frequency: Joi.string().valid("daily", "weekly", "monthly").optional(),
    target: Joi.number().integer().min(1).optional(),
    color: Joi.string().optional(),
    lastCheckedAt: Joi.date().optional(),
    streak: Joi.number().integer().min(0).optional(),
  }).min(1),
});

const habitIdParamSchema = Joi.object({
  params: Joi.object({ id: Joi.string().length(24).hex().required() }),
});

const listHabitsQuerySchema = Joi.object({
  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
  }),
});

// Learning
const createLearningSchema = Joi.object({
  body: Joi.object({
    title: Joi.string().min(1).max(300).required(),
    url: Joi.string().uri().required(),
    provider: Joi.string().allow("").max(200).optional(),
    tags: Joi.array().items(Joi.string().max(50)).default([]),
  }),
});

const updateLearningSchema = Joi.object({
  params: Joi.object({ id: Joi.string().length(24).hex().required() }),
  body: Joi.object({
    title: Joi.string().min(1).max(300).optional(),
    url: Joi.string().uri().optional(),
    provider: Joi.string().allow("").max(200).optional(),
    tags: Joi.array().items(Joi.string().max(50)).optional(),
    totalMinutes: Joi.number().integer().min(0).optional(),
  }).min(1),
});

const learningIdParamSchema = Joi.object({
  params: Joi.object({ id: Joi.string().length(24).hex().required() }),
});

const listLearningQuerySchema = Joi.object({
  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
  }),
});

// Journal
const createJournalSchema = Joi.object({
  body: Joi.object({
    title: Joi.string().allow("").max(300).optional(),
    content: Joi.string().min(1).required(),
    tags: Joi.array().items(Joi.string().max(50)).default([]),
    isPrivate: Joi.boolean().default(true),
  }),
});

const updateJournalSchema = Joi.object({
  params: Joi.object({ id: Joi.string().length(24).hex().required() }),
  body: Joi.object({
    title: Joi.string().allow("").max(300).optional(),
    content: Joi.string().min(1).optional(),
    tags: Joi.array().items(Joi.string().max(50)).optional(),
    isPrivate: Joi.boolean().optional(),
    isDeleted: Joi.boolean().optional(),
    deletedAt: Joi.date().allow(null).optional(),
  }).min(1),
});

const journalIdParamSchema = Joi.object({
  params: Joi.object({ id: Joi.string().length(24).hex().required() }),
});

const listJournalQuerySchema = Joi.object({
  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
  }),
});

// Goals
const createGoalSchema = Joi.object({
  body: Joi.object({
    title: Joi.string().min(1).max(300).required(),
    description: Joi.string().allow("").max(2000).optional(),
  }),
});

const updateGoalSchema = Joi.object({
  params: Joi.object({ id: Joi.string().length(24).hex().required() }),
  body: Joi.object({
    title: Joi.string().min(1).max(300).optional(),
    description: Joi.string().allow("").max(2000).optional(),
    status: Joi.string()
      .valid("not_started", "in_progress", "completed")
      .optional(),
    progress: Joi.number().integer().min(0).max(100).optional(),
  }).min(1),
});

const goalIdParamSchema = Joi.object({
  params: Joi.object({ id: Joi.string().length(24).hex().required() }),
});

const listGoalsQuerySchema = Joi.object({
  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
  }),
});

module.exports = Object.assign(module.exports, {
  createHabitSchema,
  updateHabitSchema,
  habitIdParamSchema,
  listHabitsQuerySchema,
  createLearningSchema,
  updateLearningSchema,
  learningIdParamSchema,
  listLearningQuerySchema,
  createJournalSchema,
  updateJournalSchema,
  journalIdParamSchema,
  listJournalQuerySchema,
  createGoalSchema,
  updateGoalSchema,
  goalIdParamSchema,
  listGoalsQuerySchema,
});
