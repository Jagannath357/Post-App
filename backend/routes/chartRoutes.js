import express from "express";
import {
  getCharts,
  getChartById,
  addChart,
  updateChart,
  deleteChart,
} from "../controllers/chartController.js";

const router = express.Router();

router.route("/").get(getCharts).post(addChart);
router.route("/:id").get(getChartById).put(updateChart).delete(deleteChart);

export default router;
