import express from "express";
import { getUsers ,createUsers } from "../Controllers/user";

const router = express.Router();

router.get("/post", getUsers);
router.post("/post", createUsers);

export default router