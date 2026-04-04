
import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {

   
    
    await prisma.comment.deleteMany();
     await prisma.post.deleteMany();
     await prisma.category.deleteMany();
     await prisma.stock.deleteMany();
    await prisma.product.deleteMany();
    await prisma.supplier.deleteMany();
    

    const passwordhash = await bcrypt.hash('123456', 10);

 const categories = await prisma.category.createMany({
    data: [
      { name: 'Technology' },
      { name: 'Science' },
      { name: 'Sports' },
    ]
  })

  
  const allCategories = await prisma.category.findMany()

  
  const post1 = await prisma.post.create({
    data: {
      name: 'John Doe',
      title: 'Introduction to Prisma',
      categoryId: allCategories[0].id, 
    }
  })

  const post2 = await prisma.post.create({
    data: {
      name: 'Jane Doe',
      title: 'The Future of Science',
      categoryId: allCategories[1].id, 
    }
  })

  const post3 = await prisma.post.create({
    data: {
      name: 'Bob Smith',
      title: 'World Cup 2026 Preview',
      categoryId: allCategories[2].id, // Sports
    }
  })

  
  await prisma.comment.createMany({
    data: [
      {
        teks: 'Great article about Prisma!',
        postId: post1.id,
        categoryId: allCategories[0].id,
      },
      {
        teks: 'Very informative post!',
        postId: post1.id,
        categoryId: allCategories[0].id,
      },
      {
        teks: 'Interesting science topic.',
        postId: post2.id,
        categoryId: allCategories[1].id,
      },
      {
        teks: 'Can not wait for the World Cup!',
        postId: post3.id,
        categoryId: allCategories[2].id,
      },
    ]
  })

 const product = await prisma.product.create({
    data: {
      name: 'Laptop',
      price: 1000000,
      
    }
  })  

   const product1 = await prisma.product.create({
    data: {
      name: 'handphone',
      price: 500000,
      
    }
  })  

  const supplier = await prisma.supplier.create({
    data: {
      name: 'pt sawit',
      email: 'sawit@example.com',
      password: passwordhash,
    },
  })  

  const supplier1 = await prisma.supplier.create({
    data: {
      name: 'pt sumber jaya',
      email: 'sumberjaya@example.com',
      password: passwordhash,

    }
  }) 

  await prisma.stock.createMany({
    data: [
      {
        productId: product.id,
        supplierId: supplier.id,
        quantity: 10,
      },
      {
        productId: product.id,
        supplierId: supplier1.id,
        quantity: 20,
      },
      {
        productId: product1.id,
        supplierId: supplier.id,
        quantity: 5,
      },
      {
        productId: product1.id,
        supplierId: supplier1.id,
        quantity: 15,
      },

    ]
  })


  console.log('Seeding selesai!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })