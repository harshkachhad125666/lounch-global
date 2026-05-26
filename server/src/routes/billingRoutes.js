import express from "express";
import { body } from "express-validator";
import { createBill, listBills } from "../controllers/billingController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = express.Router();

router.get("/bills", protect, listBills);

router.post(
  "/bill",
  protect,
  [
    body("customerName").trim().notEmpty().withMessage("Customer name is required"),
    body("gstRate").isFloat({ min: 0 }).withMessage("GST rate must be zero or more"),
    body("items").isArray({ min: 1 }).withMessage("At least one bill item is required"),
    body("items.*.productId").notEmpty().withMessage("Product id is required"),
    body("items.*.quantity").isInt({ min: 1 }).withMessage("Quantity must be at least 1")
  ],
  validateRequest,
  createBill
);

export default router;
