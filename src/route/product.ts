import express from "express";
import { createProduct, getMyProducts, uploadProductImage } from "../controller/product";
import { authMiddleware } from "../middleware/middleware";
import { upload } from "../middleware/upload";

const router = express.Router();

router.post("/products", authMiddleware, createProduct);
router.get("/supplier/products", authMiddleware, getMyProducts);
router.post("/products/image", authMiddleware, upload.single("image"), uploadProductImage);

export default router;