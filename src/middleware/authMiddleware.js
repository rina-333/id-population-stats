/**
 * Authentication and authorization middleware
 *
 * @description Middleware untuk validasi API key dan otentikasi
 */

// API key validation middleware (for future use)
export const validateApiKey = (req, res, next) => {
  const apiKey = req.headers["x-api-key"];

  // Skip validation in development
  if (process.env.NODE_ENV === "development") {
    return next();
  }

  if (!apiKey || apiKey !== process.env.API_KEY) {
    return res.status(401).json({
      success: false,
      message: "Invalid or missing API key",
    });
  }

  next();
};
