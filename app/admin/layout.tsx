"use client";

import { motion } from "framer-motion";
import { ToastProvider } from "@/components/ui/toast";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  MessageSquare,
  HelpCircle,
  Mail,
  UserPlus,
  LogOut,
  ChevronRight,
} from "lucide-react";

const sidebarLinks = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Courses", href: "/admin/courses", icon: BookOpen },
  { name: "Mentors", href: "/admin/mentors", icon: Users },
  { name: "Testimonials", href: "/admin/testimonials", icon: MessageSquare },
  { name: "FAQs", href: "/admin/faqs", icon: HelpCircle },
  { name: "Contacts", href: "/admin/contacts", icon: Mail },
  { name: "Enrollments", href: "/admin/enrollments", icon: UserPlus },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem("isAdminAuthenticated");
    const isLoginPage = pathname === "/admin/login";

    if (!auth && !isLoginPage) {
      router.push("/admin/login");
    } else {
      setIsAuthorized(true);
    }
  }, [pathname, router]);

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    localStorage.removeItem("isAdminAuthenticated");
    router.push("/admin/login");
  };

  // If on login page, just render children without sidebar
  if (pathname === "/admin/login") {
    return <ToastProvider>{children}</ToastProvider>;
  }

  // Prevent flash of content
  if (!isAuthorized && pathname !== "/admin/login") {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#FDFCFB]">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <ToastProvider>
    <div className="flex h-screen bg-light-bg overflow-hidden text-text-dark">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-card-border flex flex-col z-20">
        <div className="p-6 border-b border-card-border flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
            R
          </div>
          <span className="font-black text-lg tracking-tighter">
            RG ACADEMY<span className="text-primary text-xs ml-1 font-bold">ADMIN</span>
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {sidebarLinks.map((link) => {
            const isActive = link.href === "/admin" 
              ? pathname === "/admin" 
              : pathname?.startsWith(link.href);
              
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all group ${
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                    : "text-text-muted hover:bg-primary/5 hover:text-primary"
                }`}
              >
                <div className="flex items-center gap-3">
                  <link.icon className={`w-5 h-5 ${isActive ? "text-white" : "group-hover:text-primary transition-colors"}`} />
                  {link.name}
                </div>
                {isActive && <ChevronRight className="w-4 h-4" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-card-border">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-text-muted hover:bg-red-50 hover:text-red-500 transition-all text-left"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-[#FDFCFB]/50">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-card-border flex items-center justify-between px-8 z-10">
          <h2 className="text-lg font-bold">
            {sidebarLinks.find((l) => l.href === pathname)?.name || "Dashboard"}
          </h2>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold">Admin User</p>
              <p className="text-[10px] text-text-muted uppercase tracking-widest font-bold">Super Admin</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20">
              A
            </div>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-8 relative">
           {/* Background noise/atmosphere */}
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
           <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-yellow-500/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
          
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </section>
      </main>
    </div>
    </ToastProvider>
  );
}
