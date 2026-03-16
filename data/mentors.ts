export interface Experience {
  company: string;
  position: string;
  years: string;
  description: string;
}

export interface Mentor {
  id?: number;
  slug: string;
  name: string;
  title: string;
  role: string;
  expertise: string[];
  image: string;
  coverImage: string;
  bio: string;
  philosophy: string;
  achievements: string[];
  skills: string[];
  experience: Experience[];
  courseSlugs: string[];
  linkedin: string;
  github: string;
  twitter: string;
  youtubeId: string;
  testimonials: {
    studentName: string;
    studentImage: string;
    course: string;
    rating: number;
    review: string;
  }[];
}

export const mentors: Mentor[] = [
  {
    slug: "rajesh-hamal",
    name: "Rajesh Hamal",
    title: "Senior Full-Stack Developer",
    role: "Lead Instructor – Web & Mobile",
    expertise: ["React", "Node.js", "React Native", "TypeScript", "MongoDB"],
    image: "/mentors/rajesh.jpg",
    coverImage: "/mentors/cover-rajesh.jpg",
    bio: "Rajesh has over 8 years of experience building web and mobile applications at top tech companies. He started his career as a junior developer and worked his way up to lead engineering teams. His passion for teaching led him to join Rato Guras Technology Academy, where he has helped hundreds of students launch their tech careers. He believes in learning by doing and structures his courses around real-world projects.",
    philosophy:
      "I believe every student can become a great developer with the right guidance and hands-on practice. My teaching style focuses on building real projects from day one, making mistakes, and learning from them. Theory is important, but nothing beats the confidence that comes from shipping real code.",
    achievements: [
      "Trained 500+ students in web development",
      "Built 30+ production applications",
      "Speaker at Nepal Tech Conference 2024",
      "Open-source contributor with 2000+ GitHub stars",
      "Former Senior Engineer at a Fortune 500 company",
    ],
    skills: [
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "React Native",
      "MongoDB",
      "PostgreSQL",
      "Docker",
      "AWS",
      "GraphQL",
      "REST API",
      "Git",
    ],
    experience: [
      {
        company: "Rato Guras Technology Academy",
        position: "Lead Instructor",
        years: "2022 – Present",
        description:
          "Leading web and mobile development courses, mentoring students, and building curriculum for the academy.",
      },
      {
        company: "TechCorp Solutions",
        position: "Senior Full-Stack Developer",
        years: "2019 – 2022",
        description:
          "Led a team of 8 developers building enterprise SaaS applications. Managed architecture decisions and code reviews.",
      },
      {
        company: "Digital Nepal Pvt. Ltd.",
        position: "Full-Stack Developer",
        years: "2016 – 2019",
        description:
          "Built and maintained multiple client projects using React, Node.js, and MongoDB. Delivered 15+ successful projects.",
      },
      {
        company: "StartupHub",
        position: "Junior Developer",
        years: "2014 – 2016",
        description:
          "Started career building web applications for local startups. Gained experience in JavaScript ecosystem.",
      },
    ],
    courseSlugs: ["full-stack-web-development", "mobile-app-development"],
    linkedin: "https://linkedin.com/in/rajeshhamal",
    github: "https://github.com/rajeshhamal",
    twitter: "https://twitter.com/rajeshhamal",
    youtubeId: "dQw4w9WgXcQ",
    testimonials: [
      {
        studentName: "Anish Poudel",
        studentImage: "/testimonials/anish.jpg",
        course: "Full-Stack Web Development",
        rating: 5,
        review:
          "Rajesh sir is an incredible teacher. He explains complex concepts so simply and always makes sure every student understands before moving forward. The projects we built were actually portfolio-worthy!",
      },
      {
        studentName: "Priya Gurung",
        studentImage: "/testimonials/priya.jpg",
        course: "Mobile App Development",
        rating: 5,
        review:
          "The best mentor I've ever had. Rajesh sir's approach to teaching through real projects completely changed how I learn. I landed my first job within 2 months of completing the course.",
      },
    ],
  },
  {
    slug: "sita-sharma",
    name: "Sita Sharma",
    title: "Lead UX Designer & Marketing Strategist",
    role: "Instructor – Design & Marketing",
    expertise: ["UI/UX Design", "Figma", "Digital Marketing", "SEO", "Branding"],
    image: "/mentors/sita.jpg",
    coverImage: "/mentors/cover-sita.jpg",
    bio: "Sita is a passionate designer and digital marketer with over 6 years of experience working with international brands and agencies. She has designed products used by millions of users and managed marketing campaigns with significant ROI. At Rato Guras, she brings her real-world experience into the classroom, helping students understand both the creative and strategic sides of digital design and marketing.",
    philosophy:
      "Design and marketing are two sides of the same coin – both are about understanding people. I teach my students to empathize with users, think strategically, and create experiences that are both beautiful and effective. Every pixel and every campaign should have a purpose.",
    achievements: [
      "Designed products with 2M+ active users",
      "Managed marketing budgets totaling $500K+",
      "Winner of Nepal Design Awards 2023",
      "Published author on UX best practices",
      "Guest speaker at multiple design conferences",
    ],
    skills: [
      "Figma",
      "Adobe XD",
      "UI Design",
      "UX Research",
      "Prototyping",
      "SEO",
      "Google Ads",
      "Social Media Marketing",
      "Content Strategy",
      "Analytics",
      "Branding",
      "Copywriting",
    ],
    experience: [
      {
        company: "Rato Guras Technology Academy",
        position: "Instructor – Design & Marketing",
        years: "2023 – Present",
        description:
          "Teaching UI/UX design and digital marketing courses. Designing the academy's brand identity and marketing strategy.",
      },
      {
        company: "Creative Studio International",
        position: "Lead UX Designer",
        years: "2020 – 2023",
        description:
          "Led design for enterprise clients across fintech, healthcare, and e-commerce sectors. Managed a design team of 5.",
      },
      {
        company: "BrandWorks Agency",
        position: "UI/UX Designer & Marketing Lead",
        years: "2018 – 2020",
        description:
          "Handled both design and marketing for 20+ client projects. Specialized in conversion-optimized landing pages.",
      },
    ],
    courseSlugs: ["ui-ux-design-masterclass", "digital-marketing-seo"],
    linkedin: "https://linkedin.com/in/sitasharma",
    github: "https://github.com/sitasharma",
    twitter: "https://twitter.com/sitasharma",
    youtubeId: "dQw4w9WgXcQ",
    testimonials: [
      {
        studentName: "Kabita Rai",
        studentImage: "/testimonials/kabita.jpg",
        course: "UI/UX Design Masterclass",
        rating: 5,
        review:
          "Sita ma'am transformed how I think about design. Her focus on user empathy and practical assignments made me a much better designer. I'm now working as a UI designer at a tech startup!",
      },
      {
        studentName: "Bikash Shrestha",
        studentImage: "/testimonials/bikash.jpg",
        course: "Digital Marketing & SEO",
        rating: 4,
        review:
          "The marketing course gave me practical skills I could immediately apply to my business. Sita ma'am's approach is very hands-on and real-world focused.",
      },
    ],
  },
  {
    slug: "arun-thapa",
    name: "Arun Thapa",
    title: "Data Scientist & DevOps Engineer",
    role: "Instructor – Data Science & DevOps",
    expertise: ["Python", "Machine Learning", "Docker", "AWS", "Kubernetes"],
    image: "/mentors/arun.jpg",
    coverImage: "/mentors/cover-arun.jpg",
    bio: "Arun combines the worlds of data science and DevOps with over 6 years of hands-on experience. He has built data pipelines, trained ML models, and set up cloud infrastructure for companies ranging from startups to enterprises. His unique blend of skills allows him to teach students the full lifecycle of data-driven applications – from model training to deployment at scale.",
    philosophy:
      "Data and infrastructure are the backbone of modern technology. I teach my students not just to write code, but to think about scalability, reliability, and the impact of their work. Every tool we learn should solve a real problem.",
    achievements: [
      "Built ML models serving 1M+ predictions daily",
      "Reduced infrastructure costs by 40% through optimization",
      "AWS Certified Solutions Architect",
      "Kubernetes Certified Administrator",
      "Active open-source contributor",
    ],
    skills: [
      "Python",
      "TensorFlow",
      "Scikit-learn",
      "Pandas",
      "Docker",
      "Kubernetes",
      "AWS",
      "Terraform",
      "CI/CD",
      "Linux",
      "PostgreSQL",
      "Apache Spark",
    ],
    experience: [
      {
        company: "Rato Guras Technology Academy",
        position: "Instructor – Data Science & DevOps",
        years: "2023 – Present",
        description:
          "Teaching Python, data science, and DevOps courses. Building the academy's internal tech infrastructure.",
      },
      {
        company: "DataFlow Analytics",
        position: "Senior Data Scientist",
        years: "2020 – 2023",
        description:
          "Built predictive models for financial services clients. Led a team of data engineers and analysts.",
      },
      {
        company: "CloudScale Technologies",
        position: "DevOps Engineer",
        years: "2018 – 2020",
        description:
          "Managed cloud infrastructure on AWS. Implemented CI/CD pipelines and containerized application deployments.",
      },
    ],
    courseSlugs: ["python-and-data-science", "devops-cloud-computing"],
    linkedin: "https://linkedin.com/in/arunthapa",
    github: "https://github.com/arunthapa",
    twitter: "https://twitter.com/arunthapa",
    youtubeId: "dQw4w9WgXcQ",
    testimonials: [
      {
        studentName: "Deepak Adhikari",
        studentImage: "/testimonials/deepak.jpg",
        course: "Python & Data Science",
        rating: 5,
        review:
          "Arun sir made Python and data science feel approachable. His real-world examples and patient teaching style helped me go from zero to building my own ML projects in just a few months.",
      },
      {
        studentName: "Manisha KC",
        studentImage: "/testimonials/manisha.jpg",
        course: "DevOps & Cloud Computing",
        rating: 5,
        review:
          "The DevOps course was intense but incredibly rewarding. Arun sir's hands-on approach means you actually learn to DO things, not just read about them. Worth every penny.",
      },
    ],
  },
];
