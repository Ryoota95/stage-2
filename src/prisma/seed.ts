import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();
  await prisma.transaction.deleteMany();

  const hashedPassword = await bcrypt.hash("123456", 10);

  // create Users
  await prisma.user.createMany({
    data: [
      {
        name: "Alice",
        email: "alice@gmail.com",
        password: hashedPassword,
        role: "admin"
      },
      {
        name: "Ayu",
        email: "ayu@gmail.com",
        password: hashedPassword
      },
      {
        name: "Andini",
        email: "andini@gmail.com",
        password: hashedPassword
      }
    ]
  });

  // create Products
  await prisma.product.createMany({
    data: [
      { name: "Keyboard", price: 350000, stock: 10 },
      { name: "Mouse", price: 30000, stock: 15 },
      { name: "Monitor", price: 700000, stock: 20 },
      { name: "Laptop", price: 8050000, stock: 5 }
    ]
  });

  // create Transactions
  await prisma.transaction.createMany({
    data: [
      { name: "Alya", email: "alya@gmail.com", points: 2000 },
      { name: "Alisa", email: "alisa@gmail.com", points: 1500 },
      { name: "Nara", email: "nara@gmail.com", points: 1000 },
      { name: "Cyraa", email: "cyraa@gmail.com", points: 500 }
    ]
  });

}

main()
  .then(() => {
    console.log("seeding completed");
  })
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });