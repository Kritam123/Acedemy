export interface Testimonial {
  name: string;
  image: string;
  course: string;
  rating: number;
  review: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Anish Poudel",
    image: "/testimonials/anish.jpg",
    course: "Full-Stack Web Development",
    rating: 5,
    review:
      "Rato Guras completely transformed my career. The hands-on projects and mentorship helped me land my dream job as a frontend developer within weeks of graduating. The community support is incredible!",
  },
  {
    name: "Priya Gurung",
    image: "/testimonials/priya.jpg",
    course: "Mobile App Development",
    rating: 5,
    review:
      "I had zero coding experience before joining Rato Guras. Now I'm building mobile apps professionally. The instructors are patient, knowledgeable, and genuinely care about your success.",
  },
  {
    name: "Kabita Rai",
    image: "/testimonials/kabita.jpg",
    course: "UI/UX Design Masterclass",
    rating: 5,
    review:
      "The design masterclass opened my eyes to how real design works. From user research to high-fidelity prototypes, everything was taught with real-world examples. Best investment I've made!",
  },
  {
    name: "Deepak Adhikari",
    image: "/testimonials/deepak.jpg",
    course: "Python & Data Science",
    rating: 5,
    review:
      "The data science course at Rato Guras is world-class. The projects using real datasets made learning so practical and engaging. I'm now working as a data analyst and loving it.",
  },
  {
    name: "Bikash Shrestha",
    image: "/testimonials/bikash.jpg",
    course: "Digital Marketing & SEO",
    rating: 4,
    review:
      "I started my own digital marketing agency after completing this course. The practical knowledge and hands-on campaign management experience gave me the confidence to go independent.",
  },
  {
    name: "Manisha KC",
    image: "/testimonials/manisha.jpg",
    course: "DevOps & Cloud Computing",
    rating: 5,
    review:
      "Coming from a sysadmin background, the DevOps course was exactly what I needed to modernize my skills. Docker, Kubernetes, CI/CD – I learned it all with hands-on labs. Highly recommend!",
  },
];
