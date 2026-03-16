const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL,
});

const coursesData = [
    {
        slug: "full-stack-web-development",
        title: "Full Stack Web Development",
        description: "Master modern web development from front-end to back-end. Build real-world projects with React, Node.js, and databases.",
        shortDescription: "Master React, Node.js & databases with hands-on projects.",
        duration: "6 Months",
        level: "Beginner",
        instructor: "Aarav Sharma",
        instructorSlug: "aarav-sharma",
        image: "",
        rating: 4.9,
        featured: true,
        students: 1240,
        price: "45000",
        category: "Web Development",
        outcomes: [
            "Build production-ready web applications",
            "Master React.js and Next.js",
            "Create RESTful APIs with Node.js",
            "Work with PostgreSQL and MongoDB",
            "Deploy applications to cloud platforms",
        ],
        requirements: ["Basic computer literacy", "Willingness to learn", "Laptop with internet"],
        targetAudience: ["Aspiring web developers", "Career changers", "Students seeking practical skills"],
    },
    {
        slug: "python-data-science",
        title: "Python & Data Science",
        description: "Dive into the world of data science with Python. Learn data analysis, visualization, machine learning, and AI fundamentals.",
        shortDescription: "Learn Python, data analysis, ML & AI with real projects.",
        duration: "5 Months",
        level: "Intermediate",
        instructor: "Priya Thapa",
        instructorSlug: "priya-thapa",
        image: "",
        rating: 4.8,
        featured: false,
        students: 890,
        price: "40000",
        category: "Data Science",
        outcomes: [
            "Analyze and visualize data with Python",
            "Build machine learning models",
            "Work with Pandas, NumPy, and Scikit-learn",
            "Create data dashboards",
            "Understand deep learning basics",
        ],
        requirements: ["Basic programming knowledge", "High school math", "Laptop"],
        targetAudience: ["Aspiring data scientists", "Analysts", "Engineers wanting to learn ML"],
    },
    {
        slug: "uiux-design",
        title: "UI/UX Design Mastery",
        description: "Learn to design beautiful, user-centered digital products. Master Figma, design systems, prototyping, and user research.",
        shortDescription: "Master Figma, prototyping & user-centered design.",
        duration: "4 Months",
        level: "Beginner",
        instructor: "Sita Gurung",
        instructorSlug: "sita-gurung",
        image: "",
        rating: 4.7,
        featured: true,
        students: 650,
        price: "35000",
        category: "Design",
        outcomes: [
            "Design professional UI in Figma",
            "Conduct user research",
            "Build design systems",
            "Create interactive prototypes",
            "Present design decisions",
        ],
        requirements: ["No prior design experience needed", "Creative mindset", "Laptop"],
        targetAudience: ["Aspiring designers", "Developers wanting design skills", "Entrepreneurs"],
    }
];

const modulesData = [
    {
        courseSlug: "full-stack-web-development",
        modules: [
            {
                title: "Introduction to Web Development",
                lessons: [
                    { title: "Internet & How Web Works", duration: "1h 20m", preview: true },
                    { title: "Setting up Development Environment", duration: "45m" },
                ]
            },
            {
                title: "HTML5 & CSS3 Fundamentals",
                lessons: [
                    { title: "HTML Semantic Elements", duration: "1h", preview: true },
                    { title: "CSS Box Model & Flexbox", duration: "1h 30m" },
                ]
            }
        ]
    }
];

async function main() {
  console.log("Start seeding...");
  for (const course of coursesData) {
    const createdCourse = await prisma.course.upsert({
      where: { slug: course.slug },
      update: course,
      create: course,
    });

    const mData = modulesData.find(m => m.courseSlug === course.slug);
    if (mData) {
      for (const m of mData.modules) {
        await prisma.module.create({
          data: {
            title: m.title,
            courseId: createdCourse.id,
            lessons: {
              create: m.lessons
            }
          }
        });
      }
    }
  }
  console.log("Seeding finished.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
