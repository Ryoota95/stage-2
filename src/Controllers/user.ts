import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export const createUsers = async (req:Request, res:Response) => {
    try {
       const {name, email} = req.body 
       const user =  await prisma.user.create({
            data:{name,email},
        })
        res.json(user)
    } catch(error) {
        res.status(500).json({error : 'error ges'});
    }
}  

export const getUsers = async (req:Request, res:Response) => {
    const users = await prisma.user.findMany();
    res.json(users)
}