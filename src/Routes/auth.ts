import express from "express";
import {register,login,forgotPassword} from "../Controllers/auth";
import {authenticate,authorizeRole} from "../middlewares/auth";
import { upload } from "../utils/multer";

const router = express.Router();

router.post("/register",upload.single("profile"), register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);

router.get(
  "/admin",
  authenticate,
  authorizeRole("admin"),
  (req, res) => {
    res.json({ message: "welcome admin" });
  }
);

export default router;