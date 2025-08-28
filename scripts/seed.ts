const { PrismaClient } = require("@prisma/client");
const database = new PrismaClient();

async function main() {
  try {
    const categories = [
       {
        name: "Second-Year-Mpc",
        subCategories: {
          create: [
            { name: "Physics" },
            { name: "Chemistry" },
            { name: "Botony" },
            { name: "Zoology" },
          ],
        },
      },
      {
        name: "First-Year-Bipc",
        subCategories: {
          create: [
            { name: "Physics" },
            { name: "Chemistry" },
            { name: "Botony" },
            { name: "Zoology" },
          ],
        },
      },

      
       {
        name: "First-Year-MPC",
        subCategories: {
          create: [
            { name: "Physics" },
            { name: "Chemistry" },
            { name: "Maths" },
            
          ],
        },
      },
       {
        name: "Second-Year-Bipc",
        subCategories: {
          create: [
            { name: "Physics" },
            { name: "Chemistry" },
            { name: "Maths" },
            ],
        },
      },
    ];

    await database.level.createMany({
      data: [
        { name: "Beginner" },
        { name: "Intermediate" },
        { name: "Expert" },
        { name: "All levels" },
      ],
    });
    
    // Sequentially create each category with its subcategories
    for (const category of categories) {
      await database.category.create({
        data: {
          name: category.name,
          subCategories: category.subCategories,
        },
        include: {
          subCategories: true,
        },
      });
    }

    

    console.log("Seeding successfully");
  } catch (error) {
    console.log("Seeding failed", error);
  } finally {
    await database.$disconnect();
  }
}

main();
