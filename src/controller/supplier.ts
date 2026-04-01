import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const updateSupplierStock = async (
  req: Request,
  res: Response,
  next: any
) => {
  const { updates } = req.body;

  try {
    if (!updates || !Array.isArray(updates)) {
      throw { status: 400, message: "updates harus berupa array" };
    }

    await prisma.$transaction(async (tx) => {
      for (const item of updates) {
        const { supplierId, productId, quantity } = item;

        // validasi quantity update
        if (quantity === 0) {
          throw {
            status: 400,
            message: "quantity tidak boleh 0",
          };
        }

        // cek supplier
        const supplier = await tx.supplier.findUnique({
          where: { id: supplierId },
        });

        if (!supplier) {
          throw {
            status: 404,
            message: `supplier ${supplierId} tidak ditemukan`,
          };
        }

        // cek stock
        const stock = await tx.stock.findUnique({ where: { productId_supplierId: { supplierId, productId } } });
        

        if (!stock) {
          throw {status: 404, message: `stock supplier ${supplierId} tidak ditemukan`};
        }

        const newStock = stock.quantity + quantity;

        // validasi stock tidak boleh minus
        if (newStock < 0) {
          throw {
            status: 400,
            message: "stock tidak boleh negatif",
          };
        }

        // update stock
        await tx.stock.update({
          where: {
            productId_supplierId: {
              productId,
              supplierId,
            },
          },
          data: {
            quantity: newStock,
          },
        });
      }
    });

    res.status(200).json({
      success: true,
      message: "stock berhasil diperbarui",
    });
  } catch (error) {
    next(error);
  }
};