import  express from "express";
import { updateSupplierStock } from "../controller/supplier";

const router = express.Router();

router.post("/update-stock", updateSupplierStock);

export default router