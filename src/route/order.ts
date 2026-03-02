import  express  from "express";
import { addOrder, getOrder } from "../controller/order";

const router = express.Router()

router.get("/post", getOrder);
router.post("/post", addOrder);


export default router