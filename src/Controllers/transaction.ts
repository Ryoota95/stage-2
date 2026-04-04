import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

 export const transferPoints = async (req: Request, res: Response, next: any) => {
    const { senderId, receiverId, amount } = req.body;

    try {
        if (amount <= 0) {
            throw { status: 400, message: "jumlah point harus lebih besar dari 0" };
        }
        const [sender, receiver] = await Promise.all([
            prisma.transaction.findUnique({ where: { id: senderId } }),
            prisma.transaction.findUnique({ where: { id: receiverId } })
        ]);

        if (!sender){
            res.status(404).json({ message: "pengirim tidak ditemukan" });
            return;
        };
        if (!receiver){
            res.status(404).json({ message: "penerima tidak ditemukan" });
            return;
        }

        if (sender.points < amount ) {
             res.status(400).json({ message: "point tidak cukup" });                
          }

          

        await prisma.$transaction(async (tx) => {
            await tx.transaction.update({
                where: { id: senderId },
                data: { points:{decrement: amount}}
        })

        await tx.transaction.update({
            where: { id: receiverId },
            data: { points:{increment: amount}}
        });

        res.status(200).json({ message: "transfer berhasil" });
    })
} catch (error) {
  next(error);
};

 };

 export const userPoints = async (req: Request, res: Response, next: any) => {

   try {
       const userId = Number(req.params.id);
    const userPoints = await prisma.transaction.findUnique({
        where: { id: userId},
        select: { points: true, id: true }
    });
   res.status(200).json({ message: "data tidak ditemukan", data: userPoints });
 
   } catch (error) {
    next(error);
   }

};