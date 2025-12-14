// Simple in-memory rate limiter (per IP + path)
const windowMs = 60 * 1000; // 1 minute
const maxRequests = 20; // per window

const store = new Map();

function rateLimit(req, res, next) {
  const key = `${req.ip}:${req.baseUrl}${req.path}`;
  const now = Date.now();
  const bucket = store.get(key) || { count: 0, resetAt: now + windowMs };

  if (now > bucket.resetAt) {
    bucket.count = 0;
    bucket.resetAt = now + windowMs;
  }

  bucket.count += 1;
  store.set(key, bucket);

  if (bucket.count > maxRequests) {
    const retryAfter = Math.ceil((bucket.resetAt - now) / 1000);
    res.setHeader("Retry-After", retryAfter.toString());
    return res
      .status(429)
      .json({ message: "Too many requests, please try again later" });
  }

  next();
}

module.exports = rateLimit;



