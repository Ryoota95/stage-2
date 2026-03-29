/*import { Response, Request } from "express";
import { prisma } from "../prisma/client";

export const createPost = async (req:Request, res: Response) => {
    try {
    const { title, content, autorid} = req.body;

    const post = await prisma.post.create({data:{title,content,autorid}});
    res.json(post)
    } catch (error) {
      res.status(500).json({error : 'error ges'});
    }
}

export const getPost = async (req:Request, res:Response) => {
    const posts = await prisma.post.findMany({include: {autor: true}});
    res.json(posts)
}*/