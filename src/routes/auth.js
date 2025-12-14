const express = require("express");
const {
  register,
  login,
  getProfile,
} = require("../controllers/authController");
const auth = require("../middlewares/auth");
const validate = require("../middlewares/validate");
const { registerSchema, loginSchema } = require("../utils/schemas");
const rateLimit = require("../middlewares/rateLimit");

const router = express.Router();

router.post("/register", rateLimit, validate(registerSchema), register);
router.post("/login", rateLimit, validate(loginSchema), login);
router.get("/me", auth, getProfile);

module.exports = router;
