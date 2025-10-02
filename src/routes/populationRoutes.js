import express from "express";
import {
  getAllPopulationData,
  getPopulationByYear,
  getPopulationByYearRange,
  getGrowthRateTrends,
  getProvinceData,
  getSummaryStatistics,
} from "../controllers/populationController.js";

const router = express.Router();

// Population routes
router.get("/", getAllPopulationData);
router.get("/summary", getSummaryStatistics);
router.get("/growth-trends", getGrowthRateTrends);
router.get("/range", getPopulationByYearRange);
router.get("/:year", getPopulationByYear);
router.get("/:year/provinces", getProvinceData);
router.get("/:year/provinces/:province", getProvinceData);

export default router;
