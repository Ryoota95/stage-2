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

mana dirimu yang dahulu yang selalu pentingkan aku
mana kekasihku yang selalu buat aku bahagia itu semua sudah hilang karena dirimu yang sekarang
jika kamu tidak bisa kembali menjadi dirimu yang dahulu aku akan pergi meninggalkanmu
jangan buat aku terus berharap padamu jika kamu tidak bisa kembali menjadi dirimu yang dahulu
quote : "Aku tidak bisa memaksa kamu untuk kembali menjadi dirimu yang dahulu, tapi aku berharap kamu bisa berubah menjadi lebih baik dari sebelumnya. Aku ingin kita bisa bersama lagi, tapi jika itu tidak mungkin, aku akan menghargai keputusanmu dan tetap mencintaimu dari jauh." - Anonymous


export const getPost = async (req:Request, res:Response) => {
    const posts = await prisma.post.findMany({include: {autor: true}});
    res.json(posts)
}*/