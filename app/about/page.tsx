"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Users,
  Briefcase,
  GraduationCap,
  Rocket,
  Target,
  Award,
  HeadphonesIcon,
  MonitorPlay,
} from "lucide-react";
import SectionWrapper, { SectionHeader } from "@/components/SectionWrapper";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { VideoPlayer } from "@/components/ui/video-thumbnail-player";

const aboutFeatures = [
  { icon: Code2, title: "Project-Based Learning", description: "Learn by building real-world projects. Every course includes hands-on assignments and a capstone project for your portfolio." },
  { icon: Users, title: "Industry Mentors", description: "Learn from experienced professionals who work at top companies and bring real-world insights to every session." },
  { icon: Briefcase, title: "Career Guidance", description: "Get personalized career coaching, resume reviews, and interview preparation to land your dream tech job." },
  { icon: GraduationCap, title: "Internship Support", description: "Top students get placed at our 50+ partner companies for internships that often lead to full-time positions." },
];

const whyChooseUsFeatures = [
  { icon: Code2, title: "Practical Training", description: "80% hands-on, 20% theory approach with real-world tools and workflows." },
  { icon: MonitorPlay, title: "Live Projects", description: "Work on actual client projects and build a portfolio employers love." },
  { icon: Users, title: "Small Batch Size", description: "Maximum 20 students per batch for personalized attention and support." },
  { icon: Award, title: "Certification", description: "Industry-recognized certification upon successful course completion." },
  { icon: Briefcase, title: "Placement Assistance", description: "Dedicated career team to help you land interviews and job offers." },
  { icon: HeadphonesIcon, title: "Lifetime Support", description: "Access course materials and community support even after graduation." },
];

export default function AboutPage() {
  const [testimonials, setTestimonials] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/testimonials")
      .then(r => r.json())
      .then(setTestimonials)
      .catch(console.error);
  }, []);

  return (
    <>
      {/* About Section */}
      <SectionWrapper id="about" variant="light">
        <SectionHeader badge="About Us" title="Building Nepal's Tech Future" description="Rato Guras Technology Academy is dedicated to creating industry-ready tech professionals through practical, mentor-guided education." light />

        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white rounded-2xl border border-card-border p-8 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4"><Target className="w-6 h-6 text-primary" /></div>
            <h3 className="text-xl font-bold text-text-dark font-[var(--font-heading)] mb-3">Our Mission</h3>
            <p className="text-text-muted leading-relaxed">To empower every aspiring tech professional in Nepal with world-class, affordable, and practical education that bridges the gap between academic knowledge and industry requirements.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white rounded-2xl border border-card-border p-8 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4"><Rocket className="w-6 h-6 text-primary" /></div>
            <h3 className="text-xl font-bold text-text-dark font-[var(--font-heading)] mb-3">Our Vision</h3>
            <p className="text-text-muted leading-relaxed">To become South Asia&apos;s leading technology academy, recognized for producing skilled, innovative, and ethical tech professionals who contribute to the global digital economy.</p>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {aboutFeatures.map((feature, index) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="bg-white rounded-2xl border border-card-border p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4"><feature.icon className="w-7 h-7 text-primary" /></div>
              <h4 className="text-text-dark font-semibold mb-2">{feature.title}</h4>
              <p className="text-text-muted text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Why Choose Us */}
      <SectionWrapper variant="dark">
        <SectionHeader badge="Why Choose Us" title="What Makes Us Different" description="We don't just teach — we transform careers with a proven system that works." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUsFeatures.map((feature, index) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="glass rounded-2xl p-6 hover:bg-primary/5 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-primary/20 group-hover:bg-primary/30 flex items-center justify-center mb-4 transition-colors"><feature.icon className="w-6 h-6 text-primary" /></div>
              <h4 className="text-text-dark font-semibold text-lg mb-2">{feature.title}</h4>
              <p className="text-text-muted text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* YouTube */}
      <SectionWrapper variant="dark">
        <SectionHeader badge="See How We Teach" title="Experience Our Classroom" description="Watch how our graduates transform their careers through hands-on, project-based learning." />
        <div className="max-w-4xl mx-auto">
          <VideoPlayer thumbnailUrl="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" videoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" title="Rato Guras Academy Classroom Demo" description="See how our graduates transform their careers" />
        </div>
      </SectionWrapper>

      {/* Testimonials */}
      <SectionWrapper variant="light" className="bg-light-bg-alt">
        <SectionHeader badge="Testimonials" title="What Our Students Say" description="Hear from our graduates who have successfully launched their tech careers." light />
        {testimonials.length > 0 && (() => {
          const genders = ["women", "men", "women", "men", "women", "women"];
          const mapped = testimonials.map((t: any, i: number) => ({
            text: t.review,
            image: `https://randomuser.me/api/portraits/${genders[i % genders.length]}/${i + 1}.jpg`,
            name: t.name,
            role: t.course,
          }));
          const firstCol = mapped.slice(0, 2);
          const secondCol = mapped.slice(2, 4);
          const thirdCol = mapped.slice(4, 6);
          return (
            <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
              <TestimonialsColumn testimonials={firstCol} duration={15} />
              <TestimonialsColumn testimonials={secondCol} className="hidden md:block" duration={19} />
              <TestimonialsColumn testimonials={thirdCol} className="hidden lg:block" duration={17} />
            </div>
          );
        })()}
      </SectionWrapper>
    </>
  );
}

