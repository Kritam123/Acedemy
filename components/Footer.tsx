"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About Us" },
  { href: "/#courses", label: "Courses" },
  { href: "/#mentors", label: "Mentors" },
  { href: "/#faq", label: "FAQ" },
];

const courseLinks = [
  { href: "/courses/full-stack-web-development", label: "Web Development" },
  { href: "/courses/ui-ux-design-masterclass", label: "UI/UX Design" },
  { href: "/courses/python-and-data-science", label: "Data Science" },
  { href: "/courses/mobile-app-development", label: "Mobile Development" },
  { href: "/courses/digital-marketing-seo", label: "Digital Marketing" },
  { href: "/courses/devops-cloud-computing", label: "DevOps & Cloud" },
];

const socialLinks = [
  { href: "https://facebook.com", label: "Facebook", icon: "FB" },
  { href: "https://instagram.com", label: "Instagram", icon: "IG" },
  { href: "https://linkedin.com", label: "LinkedIn", icon: "LI" },
  { href: "https://youtube.com", label: "YouTube", icon: "YT" },
];

export default function Footer() {
  return (
    <footer className="bg-dark-section text-text-dark">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="relative w-10 h-10">
                <Image
                  src="/images/logo.png"
                  alt="Rato Guras Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-text-dark font-bold text-lg leading-tight">
                  Rato Guras
                </span>
                <span className="text-text-muted text-[10px] leading-tight tracking-wider uppercase">
                  Technology Academy
                </span>
              </div>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              Empowering the next generation of tech leaders with practical, project-based
              education. Join our community and transform your career.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-primary/5 hover:bg-primary/20 hover:text-primary border border-card-border flex items-center justify-center text-xs font-bold text-text-muted transition-all hover:-translate-y-0.5"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-text-dark font-semibold text-sm uppercase tracking-wider mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-muted hover:text-primary text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-text-dark font-semibold text-sm uppercase tracking-wider mb-6">
              Courses
            </h3>
            <ul className="space-y-3">
              {courseLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-muted hover:text-primary text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-text-dark font-semibold text-sm uppercase tracking-wider mb-6">
              Contact Us
            </h3>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-text-muted text-sm">
                  Kathmandu, Nepal
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-text-muted text-sm">
                  +977-9800000000
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-text-muted text-sm">
                  info@ratoguras.edu.np
                </span>
              </li>
            </ul>

            <h3 className="text-text-dark font-semibold text-sm uppercase tracking-wider mb-4">
              Newsletter
            </h3>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-primary/5 border border-card-border rounded-xl px-4 py-2.5 text-sm text-text-dark placeholder:text-text-muted focus:outline-none focus:border-primary/50 transition-colors"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary-dark text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex-shrink-0"
              >
                Join
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-card-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} Rato Guras Technology Academy. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-text-muted hover:text-primary text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-text-muted hover:text-primary text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
