const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL,
});

async function test() {
  try {
    console.log("Connecting...");
    await prisma.$connect();
    console.log("Connected successfully!");
    const count = await prisma.user.count();
    console.log("User count:", count);
  } catch (e) {
    console.error("Connection failed:");
    console.error(e);
  } finally {
    await prisma.$disconnect();
  }
}

test();
