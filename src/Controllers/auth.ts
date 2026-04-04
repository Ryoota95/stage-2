import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { signToken } from "../utils/jwt";
import { validateRegister } from "../validation/auth";

const prisma = new PrismaClient();

export const register = async (req: Request, res: Response) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const { name, email, password } = req.body;
    const profile = req.file ? req.file.filename : null;

    const error = validateRegister(email, password);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        profile
      }
    });

    res.json(user);
  } catch (error) {
    console.error("REGISTER ERROR:", error);
    res.status(500).json({
      message: "register failed",
      error
    });
  }
};
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({ message: "wrong password" });
  }

  const token = signToken({
    id: user.id,
    role: user.role
  });

  res.json({ token, profile: user.profile });
};

export const forgotPassword = async (req: Request, res: Response) => {
  const { email } = req.body;

  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }

  const resetToken = signToken({ id: user.id });

  await prisma.user.update({
    where: { email },
    data: { resetToken }
  });

  res.json({ resetToken });
};