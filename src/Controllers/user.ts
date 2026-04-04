import { Request, Response } from "express";
import { prisma } from "../prisma/client";
import bcrypt from "bcryptjs";

export const createUsers = async (req:Request, res:Response) => {
    try {
       const {name, email, password, profile} = req.body;

       const hashedPassword = await bcrypt.hash(password, 10);

       const user =  await prisma.user.create({
            data :{name,email, password, profile},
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