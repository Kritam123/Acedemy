"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BookOpen, Mail, Phone, MapPin } from "lucide-react";
import SectionWrapper, { SectionHeader } from "@/components/SectionWrapper";

export default function ContactPage() {
  return (
    <>
      {/* CTA Section */}
      <section className="relative py-24 lg:py-32 bg-dark-section overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block bg-primary/20 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              Start Today
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-text-dark font-[var(--font-heading)] mb-6">
              Start Your{" "}
              <span className="gradient-text">Tech Journey</span> Today
            </h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto mb-10">
              Join 1,200+ students who have transformed their careers at Rato
              Guras Technology Academy. Your future in tech starts with a single
              step.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
              >
                Enroll Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 bg-text-dark/5 hover:bg-text-dark/10 border border-card-border text-text-dark px-10 py-4 rounded-xl font-semibold text-lg transition-all hover:-translate-y-0.5"
              >
                <BookOpen className="w-5 h-5" />
                Browse Courses
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <SectionWrapper variant="light">
        <SectionHeader
          badge="Get In Touch"
          title="Contact Us"
          description="Have questions about our courses or enrollment? Reach out to us and we'll get back to you within 24 hours."
          light
        />
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto mt-12">
          {/* Info Cards */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl border border-card-border p-6 shadow-sm flex items-start gap-6 hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="text-text-dark font-semibold mb-1">Email Us</h4>
                <p className="text-text-muted text-sm">info@ratoguras.edu.np</p>
                <p className="text-text-muted text-sm">support@ratoguras.edu.np</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-card-border p-6 shadow-sm flex items-start gap-6 hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="text-text-dark font-semibold mb-1">Call Us</h4>
                <p className="text-text-muted text-sm">+977-01-1234567</p>
                <p className="text-text-muted text-sm">+977-9876543210</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-card-border p-6 shadow-sm flex items-start gap-6 hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="text-text-dark font-semibold mb-1">Visit Us</h4>
                <p className="text-text-muted text-sm">New Baneshwor, Kathmandu</p>
                <p className="text-text-muted text-sm">Nepal</p>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl border border-card-border p-8 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl" />
            
            <form onSubmit={async (e) => {
              e.preventDefault();
              try {
                await new Promise(resolve => setTimeout(resolve, 500));
                alert("Message sent successfully!");
                (e.target as HTMLFormElement).reset();
              } catch (err) {
                alert("Failed to send message. Please try again.");
              }
            }} className="space-y-6 relative">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-text-dark ml-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    required
                    className="w-full px-5 py-3 rounded-xl border border-card-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-light-bg/50"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-text-dark ml-1">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="john@example.com"
                    required
                    className="w-full px-5 py-3 rounded-xl border border-card-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-light-bg/50"
                  />
                </div>
              </div>
              <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-text-dark ml-1">Phone Number (Optional)</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+977-98..."
                    className="w-full px-5 py-3 rounded-xl border border-card-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-light-bg/50"
                  />
                </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-text-dark ml-1">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="How can we help you?"
                  required
                  className="w-full px-5 py-3 rounded-xl border border-card-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-light-bg/50 resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-primary/25 flex items-center justify-center gap-2 group"
              >
                Send Message
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </SectionWrapper>
    </>
  );
}
