

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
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