import  express  from "express";
import { registerSupplier, loginSupplier } from "../controller/auth";

const router = express.Router();

router.post("/register", registerSupplier);
router.post("/login", loginSupplier);


export default router
