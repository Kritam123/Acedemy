const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  try {
    const enrollments = await prisma.enrollment.findMany({
      include: { course: true }
    });
    console.log(JSON.stringify(enrollments, null, 2));
  } catch (e) {
    console.error(e);
  } finally {
    await prisma.$disconnect();
  }
}

main();
