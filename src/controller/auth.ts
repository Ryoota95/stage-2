import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export const registerSupplier = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  const hashPassword = await bcrypt.hash(password, 10);

  const supplier = await prisma.supplier.create({
    data: {
      name,
      email,
      password: hashPassword,
    },
  });

  res.status(201).json({
    message: "register berhasil",
    data: supplier,
  });
};

export const loginSupplier = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const supplier = await prisma.supplier.findUnique({
    where: { email },
  });

  if (!supplier) {
    return res.status(404).json({
      message: "supplier tidak ditemukan",
    });
  }

  const isMatch = await bcrypt.compare(password, supplier.password);

  if (!isMatch) {
    return res.status(400).json({
      message: "password salah",
    });
  }

  const token = jwt.sign(
    { id: supplier.id },
    "secretkey",
    { expiresIn: "1d" }
  );

  res.status(200).json({
    message: "login berhasil",
    token,
  });
};