import express from "express";

import { getPosts, getPostComments,getSummary } from "../controller/post";

const router = express.Router();

router.get("/post/comments-summary",getSummary)
router.get("/post",getPosts)
router.get("/post/:id/comments",getPostComments)


export default router
