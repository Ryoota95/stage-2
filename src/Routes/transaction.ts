import  express  from "express";
import { transferPoints, userPoints } from "../Controllers/transaction";

const router = express.Router();

router.post("/transfer", transferPoints);
router.get("/points/:id", userPoints);

export default router;