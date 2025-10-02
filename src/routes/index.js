import express from "express";
import populationRoutes from "./populationRoutes.js";

const router = express.Router();

// Health check
router.get("/health", (req, res) => {
  res.json({
    success: true,
    status: "OK",
    message: "Indonesian Population API is running",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

// API Info
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Indonesian Population Data API",
    version: "1.0.0",
    endpoints: {
      health: "/api/v1/health",
      population: "/api/v1/population",
      summary: "/api/v1/population/summary",
      growthTrends: "/api/v1/population/growth-trends",
      yearRange: "/api/v1/population/range?startYear=2010&endYear=2024",
      specificYear: "/api/v1/population/:year",
      provinces: "/api/v1/population/:year/provinces",
      specificProvince: "/api/v1/population/:year/provinces/:province",
    },
    dataRange: "2010-2024",
    description:
      "API providing Indonesian population data and demographic insights",
  });
});

// Mount population routes
router.use("/population", populationRoutes);

export default router;
