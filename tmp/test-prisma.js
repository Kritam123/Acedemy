const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  try {
    const testimonialCount = await prisma.testimonial.count();
    console.log("Testimonial count:", testimonialCount);
    
    const contactCount = await prisma.contact.count();
    console.log("Contact count:", contactCount);
    
    const faqCount = await prisma.fAQ.count();
    console.log("FAQ count:", faqCount);
    
    console.log("SUCCESS: All models are accessible.");
  } catch (error) {
    console.error("ERROR:", error.message);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
