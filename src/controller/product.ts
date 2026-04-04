import { Response } from "express";
import { PrismaClient } from "@prisma/client";
import { AuthRequest } from "../middleware/middleware";

const prisma = new PrismaClient();

export const createProduct = async (req: AuthRequest, res: Response) => {
  const { name, price } = req.body;

  if (name.length < 3) {
    return res.status(400).json({ message: "nama minimal 3 huruf" });
  }

  if (price < 0) {
    return res.status(400).json({ message: "harga tidak boleh negatif" });
  }

  const product = await prisma.product.create({
    data: { name, price, supplierId: req.supplierId },
  });

  res.status(201).json({
    message: "product berhasil dibuat",
    data: product,
  });
};

export const getMyProducts = async (req: AuthRequest, res: Response) => {
  const products = await prisma.product.findMany({
    where: { supplierId: req.supplierId },
  });

  res.status(200).json({ data: products });
};

export const uploadProductImage = async (req: AuthRequest,res: Response) => {const productId = Number(req.body.productId);

  if (!req.file) {return res.status(400).json({message: "file wajib diupload",});}

  const updated = await prisma.product.update({
    where: { id: productId },data: {imageUrl: req.file.filename,},
  });

  res.status(200).json({message: "upload berhasil",data: updated,});
};