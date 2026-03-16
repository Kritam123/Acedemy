"use client";

import {
  Home,
  User,
  Layers,
  GraduationCap,
  HelpCircle,
} from "lucide-react";
import { NavBar } from "@/components/ui/tubelight-navbar";

const tubelightNavItems = [
  { name: "Home", url: "/", icon: Home },
  { name: "About", url: "/about", icon: User },
  { name: "Courses", url: "/courses", icon: Layers },
  { name: "Mentors", url: "/mentors", icon: GraduationCap },
  { name: "FAQ", url: "/faq", icon: HelpCircle },
];

export default function TubelightNav() {
  return <NavBar items={tubelightNavItems} />;
}
