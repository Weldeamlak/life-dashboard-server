const jwt = require("jsonwebtoken");

function getJwtSecret() {
  if (!process.env.JWT_SECRET) {
    console.warn(
      "⚠️  JWT_SECRET is not set in environment variables. Using default secret for development."
    );
    return "default-jwt-secret-for-development-only-change-in-production";
  }
  return process.env.JWT_SECRET;
}

function generateAccessToken(userId, expiresIn = "1h") {
  return jwt.sign({ sub: userId }, getJwtSecret(), { expiresIn });
}

function verifyAccessToken(token) {
  return jwt.verify(token, getJwtSecret());
}

module.exports = {
  generateAccessToken,
  verifyAccessToken,
};
