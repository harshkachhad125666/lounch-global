import express from "express";
import { body } from "express-validator";
import { addProduct, editProduct, listProducts, removeProduct } from "../controllers/productController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";

const router = express.Router();

const productRules = [
  body("name").trim().notEmpty().withMessage("Product name is required"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  body("quantity").isInt({ min: 0 }).withMessage("Quantity must be zero or more"),
  body("supplier").trim().notEmpty().withMessage("Supplier is required")
];

router.get("/", protect, listProducts);
router.post("/", protect, productRules, validateRequest, addProduct);
router.put("/:id", protect, productRules, validateRequest, editProduct);
router.delete("/:id", protect, removeProduct);

export default router;
