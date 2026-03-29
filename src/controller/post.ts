import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();


export const getPosts = async ( req: Request, res: Response ) => {
  const { categoryId } = req.query

  const posts = await prisma.post.findMany({
    where: {
      categoryId: categoryId ? Number(categoryId) : undefined,
    },
    include: {
      category: true,
      comments: true,
    }
  })

  res.json({ data: posts })
}


export const getPostComments = async (req: Request, res: Response) => {
  const { id } = req.params
  const { skip = 0, limit = 10 } = req.query

  const comments = await prisma.comment.findMany({
    where: {
      postId: Number(id),
    },
    skip: Number(skip),
    take: Number(limit),
  })

  const total = await prisma.comment.count({
    where: { postId: Number(id) }
  })

  res.json({
    data: comments,
    meta: { total, skip: Number(skip), limit: Number(limit) }
  })
}


 export const getSummary = async  (req: Request, res: Response) => {
  const { skip = 0, limit = 10, minComments = 0 } = req.query

  const summary = await prisma.post.findMany({
    skip: Number(skip),
    take: Number(limit),
    include: {
      _count: {
        select: { comments: true }
      },
      category: true,
    },
    where: {
      comments: {
        some: {}
      }
    }
  })

  
  const filtered = summary.filter(
    post => post._count.comments > Number(minComments)
  )

  res.json({
    data: filtered,
    meta: {
      total: filtered.length,
      skip: Number(skip),
      limit: Number(limit),
    }
  })
}
