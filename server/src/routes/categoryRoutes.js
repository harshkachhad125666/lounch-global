import express from "express";
import { body } from "express-validator";
import { addCategory, listCategories } from "../controllers/categoryController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = express.Router();

router.get("/", protect, listCategories);

router.post(
  "/",
  protect,
  [body("name").trim().notEmpty().withMessage("Category name is required")],
  validateRequest,
  addCategory
);

export default router;
