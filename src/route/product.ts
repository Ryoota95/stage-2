import  express  from "express";
import { createProduct, getProduct } from "../controller/product";


const router = express.Router()

router.get("/post", getProduct);
router.post("/post", createProduct);

export default router