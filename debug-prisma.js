const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  try {
    console.log("Checking Course model...");
    const course = await prisma.course.findFirst({
      include: { modules: { include: { lessons: true } } }
    });
    console.log("Success! Course found with modules:", JSON.stringify(course, null, 2));
  } catch (e) {
    console.error("Prisma check failed:", e);
  } finally {
    await prisma.$disconnect();
  }
}

main();
