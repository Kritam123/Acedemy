const { PrismaClient } = require("@prisma/client");
const path = require("path");

async function main() {
  console.log("PrismaClient resolved path:", require.resolve("@prisma/client"));
  const prisma = new PrismaClient();
  try {
    const courses = await prisma.course.findMany({
      include: { modules: { include: { lessons: true } } }
    });
    console.log("Success! Fetched", courses.length, "courses.");
  } catch (e) {
    console.error("Failed:", e);
  } finally {
    await prisma.$disconnect();
  }
}

main();
