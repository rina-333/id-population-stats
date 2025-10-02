/**
 * Rate limiting middleware
 *
 * @description Middleware untuk membatasi jumlah request menggunakan express-rate-limit
 */

import rateLimit from "express-rate-limit";

export const createRateLimiter = (
  maxRequests = 100,
  windowMs = 15 * 60 * 1000
) => {
  return rateLimit({
    windowMs: windowMs, // Time window in milliseconds
    max: maxRequests, // Limit each IP to maxRequests per windowMs
    message: {
      success: false,
      message: "Too many requests, please try again later",
      retryAfter: Math.ceil(windowMs / 1000),
    },
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    handler: (req, res) => {
      res.status(429).json({
        success: false,
        message: "Too many requests, please try again later",
        retryAfter: Math.ceil(windowMs / 1000),
      });
    },
  });
};
