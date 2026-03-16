export interface CourseModule {
  title: string;
  lessons: { title: string; duration: string; preview?: boolean }[];
}

export interface Course {
  id?: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  language: string;
  certificate: boolean;
  projects: number;
  instructor: string;
  instructorSlug: string;
  instructorImage: string;
  instructorBio: string;
  rating: number;
  students: number;
  price: string;
  youtubeId: string;
  category: string;
  whoIsFor: string[];
  requirements: string[];
  outcomes: string[];
  modules: CourseModule[];
  downloads: { name: string; type: string }[];
}

export const courses: Course[] = [
  {
    slug: "full-stack-web-development",
    title: "Full-Stack Web Development",
    subtitle: "Master modern web development from front to back",
    description:
      "Dive deep into the world of full-stack web development. This comprehensive course covers everything from HTML/CSS fundamentals to building production-ready applications with React, Node.js, and MongoDB. You'll work on real-world projects, collaborate with peers, and get personalized feedback from industry mentors. By the end, you'll have a professional portfolio and the skills to land your first developer role.",
    shortDescription:
      "Master HTML, CSS, JavaScript, React, Node.js, and MongoDB to build production-ready web applications.",
    thumbnail: "/courses/fullstack.jpg",
    duration: "6 Months",
    level: "Beginner",
    language: "English / Nepali",
    certificate: true,
    projects: 12,
    instructor: "Rajesh Hamal",
    instructorSlug: "rajesh-hamal",
    instructorImage: "/mentors/rajesh.jpg",
    instructorBio:
      "Senior Full-Stack Developer with 8+ years of experience at top tech companies. Passionate about teaching and building scalable web applications.",
    rating: 4.8,
    students: 342,
    price: "Rs. 25,000",
    youtubeId: "dQw4w9WgXcQ",
    category: "Web Development",
    whoIsFor: [
      "Complete beginners wanting to start a career in tech",
      "Students looking for practical development skills",
      "Professionals switching to a tech career",
      "Freelancers wanting to build web applications",
    ],
    requirements: [
      "Basic computer literacy",
      "A laptop with internet connection",
      "Dedication to learn and practice daily",
      "No prior programming experience needed",
    ],
    outcomes: [
      "Build full-stack web applications from scratch",
      "Create responsive, modern user interfaces with React",
      "Design and implement RESTful APIs with Node.js",
      "Work with databases like MongoDB and PostgreSQL",
      "Deploy applications to cloud platforms",
      "Collaborate using Git and GitHub",
    ],
    modules: [
      {
        title: "Module 1: Web Fundamentals",
        lessons: [
          { title: "Introduction to HTML5", duration: "1h 30m", preview: true },
          { title: "CSS3 & Responsive Design", duration: "2h 00m" },
          { title: "JavaScript Essentials", duration: "2h 30m" },
          { title: "DOM Manipulation & Events", duration: "1h 45m" },
          { title: "Project: Personal Portfolio", duration: "3h 00m" },
        ],
      },
      {
        title: "Module 2: Frontend with React",
        lessons: [
          { title: "React Fundamentals & JSX", duration: "2h 00m", preview: true },
          { title: "Components, Props & State", duration: "2h 30m" },
          { title: "Hooks & Context API", duration: "2h 00m" },
          { title: "React Router & Navigation", duration: "1h 30m" },
          { title: "Project: E-commerce Frontend", duration: "4h 00m" },
        ],
      },
      {
        title: "Module 3: Backend with Node.js",
        lessons: [
          { title: "Node.js & Express Basics", duration: "2h 00m" },
          { title: "RESTful API Design", duration: "2h 30m" },
          { title: "Authentication & Authorization", duration: "2h 00m" },
          { title: "Database Integration (MongoDB)", duration: "2h 30m" },
          { title: "Project: Blog API", duration: "3h 00m" },
        ],
      },
      {
        title: "Module 4: Advanced Topics & Deployment",
        lessons: [
          { title: "TypeScript for React", duration: "2h 00m" },
          { title: "Testing & Debugging", duration: "1h 30m" },
          { title: "CI/CD & Deployment", duration: "2h 00m" },
          { title: "Performance Optimization", duration: "1h 30m" },
          { title: "Capstone Project", duration: "8h 00m" },
        ],
      },
    ],
    downloads: [
      { name: "Course Syllabus", type: "PDF" },
      { name: "Starter Files", type: "ZIP" },
      { name: "Project Requirements", type: "PDF" },
    ],
  },
  {
    slug: "ui-ux-design-masterclass",
    title: "UI/UX Design Masterclass",
    subtitle: "Design beautiful, user-centered digital experiences",
    description:
      "Learn the art and science of UI/UX design. From user research and wireframing to high-fidelity prototyping in Figma, this course covers the complete design process. You'll learn design thinking, usability principles, and how to create designs that users love. Perfect for aspiring designers and developers who want to understand design.",
    shortDescription:
      "Learn user research, wireframing, prototyping, and visual design using Figma and modern design principles.",
    thumbnail: "/courses/uiux.jpg",
    duration: "4 Months",
    level: "Beginner",
    language: "English / Nepali",
    certificate: true,
    projects: 8,
    instructor: "Sita Sharma",
    instructorSlug: "sita-sharma",
    instructorImage: "/mentors/sita.jpg",
    instructorBio:
      "Lead UX Designer with experience at international design agencies. Specializes in creating intuitive, accessible digital experiences.",
    rating: 4.9,
    students: 218,
    price: "Rs. 20,000",
    youtubeId: "dQw4w9WgXcQ",
    category: "Design",
    whoIsFor: [
      "Aspiring UI/UX designers",
      "Developers wanting to improve design skills",
      "Entrepreneurs building their own products",
      "Graphic designers transitioning to digital",
    ],
    requirements: [
      "Basic computer skills",
      "Creative mindset",
      "Figma account (free tier is fine)",
      "No prior design experience required",
    ],
    outcomes: [
      "Conduct user research and create personas",
      "Build wireframes and interactive prototypes in Figma",
      "Apply color theory, typography, and layout principles",
      "Design responsive interfaces for web and mobile",
      "Create a professional design portfolio",
      "Understand accessibility and inclusive design",
    ],
    modules: [
      {
        title: "Module 1: Design Foundations",
        lessons: [
          { title: "Introduction to UI/UX Design", duration: "1h 30m", preview: true },
          { title: "Design Thinking Process", duration: "2h 00m" },
          { title: "Color Theory & Typography", duration: "2h 00m" },
          { title: "Layout & Composition", duration: "1h 30m" },
        ],
      },
      {
        title: "Module 2: User Research & Strategy",
        lessons: [
          { title: "User Research Methods", duration: "2h 00m" },
          { title: "Creating User Personas", duration: "1h 30m" },
          { title: "Information Architecture", duration: "2h 00m" },
          { title: "User Journey Mapping", duration: "1h 30m" },
        ],
      },
      {
        title: "Module 3: Figma & Prototyping",
        lessons: [
          { title: "Figma Essentials", duration: "2h 30m", preview: true },
          { title: "Components & Design Systems", duration: "2h 00m" },
          { title: "Interactive Prototyping", duration: "2h 30m" },
          { title: "Responsive Design in Figma", duration: "2h 00m" },
        ],
      },
      {
        title: "Module 4: Portfolio & Career",
        lessons: [
          { title: "Building Your Portfolio", duration: "3h 00m" },
          { title: "Design Handoff to Developers", duration: "1h 30m" },
          { title: "Interview Preparation", duration: "1h 30m" },
          { title: "Capstone Project", duration: "6h 00m" },
        ],
      },
    ],
    downloads: [
      { name: "Course Syllabus", type: "PDF" },
      { name: "Figma Templates", type: "FIG" },
      { name: "Design Resources Pack", type: "ZIP" },
    ],
  },
  {
    slug: "python-and-data-science",
    title: "Python & Data Science",
    subtitle: "Unlock the power of data with Python",
    description:
      "Start your journey into data science with Python. This course takes you from Python basics to advanced data analysis, visualization, and machine learning. You'll work with real datasets, build predictive models, and learn to communicate insights effectively. Ideal for anyone who wants to harness the power of data.",
    shortDescription:
      "Learn Python programming, data analysis with Pandas, visualization with Matplotlib, and intro to machine learning.",
    thumbnail: "/courses/datascience.jpg",
    duration: "5 Months",
    level: "Intermediate",
    language: "English / Nepali",
    certificate: true,
    projects: 10,
    instructor: "Arun Thapa",
    instructorSlug: "arun-thapa",
    instructorImage: "/mentors/arun.jpg",
    instructorBio:
      "Data Scientist with 6+ years at analytics firms. Loves breaking down complex concepts into easy-to-understand lessons.",
    rating: 4.7,
    students: 189,
    price: "Rs. 22,000",
    youtubeId: "dQw4w9WgXcQ",
    category: "Data Science",
    whoIsFor: [
      "Students interested in data analytics",
      "Professionals wanting to add data skills",
      "Researchers needing data analysis tools",
      "Anyone curious about machine learning",
    ],
    requirements: [
      "Basic math knowledge",
      "A computer with internet access",
      "Willingness to practice coding",
      "No prior Python experience is needed",
    ],
    outcomes: [
      "Write Python programs confidently",
      "Analyze and clean real-world datasets",
      "Create stunning data visualizations",
      "Build machine learning models",
      "Use libraries like Pandas, NumPy, and Scikit-learn",
      "Present data-driven insights",
    ],
    modules: [
      {
        title: "Module 1: Python Fundamentals",
        lessons: [
          { title: "Python Setup & Basics", duration: "2h 00m", preview: true },
          { title: "Data Types & Control Flow", duration: "2h 00m" },
          { title: "Functions & Modules", duration: "1h 30m" },
          { title: "OOP in Python", duration: "2h 00m" },
        ],
      },
      {
        title: "Module 2: Data Analysis",
        lessons: [
          { title: "NumPy for Numerical Computing", duration: "2h 00m" },
          { title: "Pandas for Data Manipulation", duration: "3h 00m" },
          { title: "Data Cleaning Techniques", duration: "2h 00m" },
          { title: "Project: Exploratory Data Analysis", duration: "4h 00m" },
        ],
      },
      {
        title: "Module 3: Data Visualization",
        lessons: [
          { title: "Matplotlib & Seaborn", duration: "2h 30m" },
          { title: "Interactive Visualizations with Plotly", duration: "2h 00m" },
          { title: "Dashboard Building", duration: "2h 00m" },
          { title: "Project: Sales Dashboard", duration: "3h 00m" },
        ],
      },
      {
        title: "Module 4: Machine Learning Intro",
        lessons: [
          { title: "ML Concepts & Algorithms", duration: "2h 00m" },
          { title: "Scikit-learn Basics", duration: "2h 30m" },
          { title: "Model Evaluation & Tuning", duration: "2h 00m" },
          { title: "Capstone Project", duration: "6h 00m" },
        ],
      },
    ],
    downloads: [
      { name: "Course Syllabus", type: "PDF" },
      { name: "Python Cheat Sheet", type: "PDF" },
      { name: "Dataset Collection", type: "ZIP" },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    subtitle: "Build cross-platform apps with React Native",
    description:
      "Learn to build beautiful, performant mobile applications for both iOS and Android using React Native. This course covers everything from setting up your development environment to publishing your app on app stores. You'll build multiple real-world projects and learn modern mobile development patterns.",
    shortDescription:
      "Build cross-platform mobile apps for iOS and Android using React Native and modern development tools.",
    thumbnail: "/courses/mobile.jpg",
    duration: "5 Months",
    level: "Intermediate",
    language: "English / Nepali",
    certificate: true,
    projects: 6,
    instructor: "Rajesh Hamal",
    instructorSlug: "rajesh-hamal",
    instructorImage: "/mentors/rajesh.jpg",
    instructorBio:
      "Senior Full-Stack Developer with 8+ years of experience. Expert in React Native and mobile app architecture.",
    rating: 4.6,
    students: 156,
    price: "Rs. 28,000",
    youtubeId: "dQw4w9WgXcQ",
    category: "Mobile Development",
    whoIsFor: [
      "Developers wanting to build mobile apps",
      "Web developers transitioning to mobile",
      "Entrepreneurs with app ideas",
      "Students interested in mobile technology",
    ],
    requirements: [
      "Basic JavaScript knowledge",
      "Understanding of React fundamentals",
      "A computer capable of running emulators",
      "Enthusiasm to learn mobile development",
    ],
    outcomes: [
      "Build cross-platform mobile applications",
      "Implement navigation and state management",
      "Integrate APIs and handle data",
      "Use device features (camera, location, etc.)",
      "Publish apps to App Store and Google Play",
      "Follow mobile UI/UX best practices",
    ],
    modules: [
      {
        title: "Module 1: React Native Basics",
        lessons: [
          { title: "Environment Setup", duration: "1h 30m", preview: true },
          { title: "Core Components", duration: "2h 00m" },
          { title: "Styling & Layout", duration: "2h 00m" },
          { title: "Navigation Fundamentals", duration: "2h 00m" },
        ],
      },
      {
        title: "Module 2: Advanced Concepts",
        lessons: [
          { title: "State Management with Redux", duration: "2h 30m" },
          { title: "API Integration", duration: "2h 00m" },
          { title: "Authentication Flows", duration: "2h 00m" },
          { title: "Project: Social Media App", duration: "5h 00m" },
        ],
      },
      {
        title: "Module 3: Native Features",
        lessons: [
          { title: "Camera & Image Handling", duration: "2h 00m" },
          { title: "Maps & Location", duration: "1h 30m" },
          { title: "Push Notifications", duration: "1h 30m" },
          { title: "Offline Storage", duration: "2h 00m" },
        ],
      },
      {
        title: "Module 4: Deployment",
        lessons: [
          { title: "Performance Optimization", duration: "2h 00m" },
          { title: "Testing & Debugging", duration: "1h 30m" },
          { title: "App Store Submission", duration: "2h 00m" },
          { title: "Capstone Project", duration: "6h 00m" },
        ],
      },
    ],
    downloads: [
      { name: "Course Syllabus", type: "PDF" },
      { name: "Starter Templates", type: "ZIP" },
      { name: "Design Assets", type: "ZIP" },
    ],
  },
  {
    slug: "digital-marketing-seo",
    title: "Digital Marketing & SEO",
    subtitle: "Grow businesses online with proven strategies",
    description:
      "Master the art of digital marketing, from SEO and content marketing to social media advertising and analytics. This practical course teaches you how to create effective marketing strategies that drive real results. Perfect for entrepreneurs, marketers, and anyone wanting to grow their online presence.",
    shortDescription:
      "Learn SEO, social media marketing, Google Ads, content strategy, and analytics to grow businesses online.",
    thumbnail: "/courses/marketing.jpg",
    duration: "3 Months",
    level: "Beginner",
    language: "English / Nepali",
    certificate: true,
    projects: 5,
    instructor: "Sita Sharma",
    instructorSlug: "sita-sharma",
    instructorImage: "/mentors/sita.jpg",
    instructorBio:
      "Digital Marketing Strategist with experience managing campaigns for international brands.",
    rating: 4.5,
    students: 275,
    price: "Rs. 15,000",
    youtubeId: "dQw4w9WgXcQ",
    category: "Marketing",
    whoIsFor: [
      "Entrepreneurs wanting to market their business",
      "Marketing professionals upgrading skills",
      "Freelancers offering marketing services",
      "Students interested in digital marketing careers",
    ],
    requirements: [
      "Basic internet and computer skills",
      "Active social media accounts",
      "Willingness to experiment and analyze",
      "No marketing background required",
    ],
    outcomes: [
      "Create comprehensive digital marketing strategies",
      "Optimize websites for search engines (SEO)",
      "Run effective Google Ads campaigns",
      "Manage social media marketing campaigns",
      "Analyze metrics and generate reports",
      "Build and grow email marketing lists",
    ],
    modules: [
      {
        title: "Module 1: Marketing Foundations",
        lessons: [
          { title: "Digital Marketing Overview", duration: "1h 30m", preview: true },
          { title: "Understanding Target Audiences", duration: "1h 30m" },
          { title: "Content Marketing Strategy", duration: "2h 00m" },
          { title: "Brand Building Online", duration: "1h 30m" },
        ],
      },
      {
        title: "Module 2: SEO & SEM",
        lessons: [
          { title: "SEO Fundamentals", duration: "2h 00m" },
          { title: "Keyword Research & Strategy", duration: "2h 00m" },
          { title: "On-Page & Off-Page SEO", duration: "2h 30m" },
          { title: "Google Ads Campaigns", duration: "2h 00m" },
        ],
      },
      {
        title: "Module 3: Social Media & Email",
        lessons: [
          { title: "Social Media Strategy", duration: "2h 00m" },
          { title: "Facebook & Instagram Ads", duration: "2h 30m" },
          { title: "Email Marketing Automation", duration: "2h 00m" },
          { title: "Project: Full Campaign", duration: "4h 00m" },
        ],
      },
      {
        title: "Module 4: Analytics & Growth",
        lessons: [
          { title: "Google Analytics Mastery", duration: "2h 00m" },
          { title: "Conversion Optimization", duration: "1h 30m" },
          { title: "Marketing Automation Tools", duration: "1h 30m" },
          { title: "Capstone Project", duration: "4h 00m" },
        ],
      },
    ],
    downloads: [
      { name: "Course Syllabus", type: "PDF" },
      { name: "SEO Checklist", type: "PDF" },
      { name: "Campaign Templates", type: "ZIP" },
    ],
  },
  {
    slug: "devops-cloud-computing",
    title: "DevOps & Cloud Computing",
    subtitle: "Automate, deploy, and scale with confidence",
    description:
      "Learn DevOps practices and cloud computing with AWS. This course covers Linux, Docker, Kubernetes, CI/CD pipelines, and infrastructure as code. You'll learn to automate deployments, manage cloud infrastructure, and implement modern DevOps workflows used by top tech companies.",
    shortDescription:
      "Master Linux, Docker, Kubernetes, AWS, CI/CD pipelines, and infrastructure as code for modern DevOps.",
    thumbnail: "/courses/devops.jpg",
    duration: "6 Months",
    level: "Advanced",
    language: "English / Nepali",
    certificate: true,
    projects: 8,
    instructor: "Arun Thapa",
    instructorSlug: "arun-thapa",
    instructorImage: "/mentors/arun.jpg",
    instructorBio:
      "DevOps Engineer with experience building scalable infrastructure for high-traffic applications.",
    rating: 4.7,
    students: 124,
    price: "Rs. 30,000",
    youtubeId: "dQw4w9WgXcQ",
    category: "DevOps",
    whoIsFor: [
      "Developers wanting to learn DevOps",
      "System administrators modernizing skills",
      "IT professionals moving to cloud",
      "Teams implementing CI/CD workflows",
    ],
    requirements: [
      "Basic command line knowledge",
      "Understanding of web development basics",
      "A computer with virtualization support",
      "Basic networking concepts",
    ],
    outcomes: [
      "Set up and manage Linux servers",
      "Containerize applications with Docker",
      "Orchestrate containers with Kubernetes",
      "Build CI/CD pipelines",
      "Deploy and manage AWS infrastructure",
      "Implement infrastructure as code with Terraform",
    ],
    modules: [
      {
        title: "Module 1: Linux & Networking",
        lessons: [
          { title: "Linux Essentials", duration: "2h 00m", preview: true },
          { title: "Shell Scripting", duration: "2h 00m" },
          { title: "Networking Fundamentals", duration: "1h 30m" },
          { title: "Project: Server Setup", duration: "3h 00m" },
        ],
      },
      {
        title: "Module 2: Containerization",
        lessons: [
          { title: "Docker Fundamentals", duration: "2h 30m" },
          { title: "Docker Compose", duration: "2h 00m" },
          { title: "Kubernetes Basics", duration: "3h 00m" },
          { title: "Project: Containerized App", duration: "4h 00m" },
        ],
      },
      {
        title: "Module 3: CI/CD & Automation",
        lessons: [
          { title: "Git Workflows", duration: "1h 30m" },
          { title: "GitHub Actions", duration: "2h 00m" },
          { title: "Jenkins Pipelines", duration: "2h 00m" },
          { title: "Project: Full CI/CD Pipeline", duration: "4h 00m" },
        ],
      },
      {
        title: "Module 4: Cloud & IaC",
        lessons: [
          { title: "AWS Core Services", duration: "3h 00m" },
          { title: "Terraform Basics", duration: "2h 30m" },
          { title: "Monitoring & Logging", duration: "2h 00m" },
          { title: "Capstone Project", duration: "6h 00m" },
        ],
      },
    ],
    downloads: [
      { name: "Course Syllabus", type: "PDF" },
      { name: "Docker Cheat Sheet", type: "PDF" },
      { name: "Terraform Templates", type: "ZIP" },
    ],
  },
];
