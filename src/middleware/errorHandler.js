/**
 * Error handling middleware
 *
 * @description Middleware untuk menangani error dan memberikan response yang konsisten
 */

// Error handling middleware
export const errorHandler = (err, req, res, next) => {
  console.error("Error:", err);

  // Default error response
  let error = {
    success: false,
    message: err.message || "Internal server error",
    status: err.status || 500,
  };

  // Add stack trace in development
  if (process.env.NODE_ENV === "development") {
    error.stack = err.stack;
  }

  // Handle specific error types
  if (err.name === "ValidationError") {
    error.status = 400;
    error.message = "Validation error";
    error.details = err.details;
  }

  if (err.name === "CastError") {
    error.status = 400;
    error.message = "Invalid data format";
  }

  res.status(error.status).json(error);
};

// 404 handler for API routes
export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
    path: req.originalUrl,
    method: req.method,
    timestamp: new Date().toISOString(),
  });
};
