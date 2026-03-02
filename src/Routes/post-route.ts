import express from "express";
import { getPosts,createPosts } from "../Controllers/post-controller";

const router = express.Router();

router.get("/post", getPosts);
router.post("/post", createPosts);

export default router