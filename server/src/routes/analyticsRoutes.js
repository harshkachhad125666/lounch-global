import express from "express";
import { revenue, sales, summary } from "../controllers/analyticsController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/summary", protect, summary);
router.get("/sales", protect, sales);
router.get("/revenue", protect, revenue);

export default router;
