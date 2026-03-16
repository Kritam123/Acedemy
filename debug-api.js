const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function testApi() {
  try {
    console.log("1. Fetching courses...");
    const courses = await prisma.course.findMany({
      include: { modules: { include: { lessons: true } } },
      orderBy: { createdAt: 'desc' },
    });
    console.log(`Success! Fetched ${courses.length} courses.`);

    console.log("2. Running workaround query...");
    // The workaround in the route.ts
    const rawFeatured = await prisma.$queryRawUnsafe(`SELECT _id, featured FROM Course`);
    console.log("Success! Raw featured fetched.");

    const featuredMap = new Map(rawFeatured.map(r => [r.id || r._id.toString(), Boolean(r.featured)]));

    console.log("3. Parsing JSON fields...");
    const parsed = courses.map((c) => ({
      ...c,
      featured: featuredMap.get(c.id) || false,
      whoIsFor: JSON.parse(c.whoIsFor || '[]'),
      requirements: JSON.parse(c.requirements || '[]'),
      outcomes: JSON.parse(c.outcomes || '[]'),
      downloads: JSON.parse(c.downloads || '[]'),
    }));
    console.log("Success! All courses parsed.");
    // console.log(JSON.stringify(parsed[0], null, 2));

  } catch (error) {
    console.error("DEBUG ERROR:", error);
  } finally {
    await prisma.$disconnect();
  }
}

testApi();
