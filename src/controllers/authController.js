const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { generateAccessToken } = require("../utils/jwt");
const asyncHandler = require("../utils/asyncHandler");

const register = asyncHandler(async (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    email,
    passwordHash: hashedPassword,
    name,
  });

  await user.save();

  const accessToken = generateAccessToken(user._id);

  res.status(201).json({
    message: "User registered",
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
    },
    accessToken,
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const accessToken = generateAccessToken(user._id);
  res.json({
    message: "Logged in",
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
    },
    accessToken,
  });
});

const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.userId).select(
    "_id email name role createdAt updatedAt"
  );
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json({ user });
});

module.exports = { register, login, getProfile };
