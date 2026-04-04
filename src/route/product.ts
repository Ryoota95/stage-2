import express from "express";
import { createProduct, getMyProducts } from "../controller/product";
import { authMiddleware } from "../middleware/middleware";

const router = express.Router();

router.post("/products", authMiddleware, createProduct);
router.get("/supplier/products", authMiddleware, getMyProducts);

export default router;