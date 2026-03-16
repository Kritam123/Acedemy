"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  BookOpen,
  MessageSquare,
  UserPlus,
  ArrowUpRight,
  TrendingUp,
  Clock,
  ArrowRight,
  Mail,
  Loader2
} from "lucide-react";
import Link from "next/link";

interface DashboardData {
  stats: {
    courses: number;
    mentors: number;
    enrollments: number;
    testimonials: number;
    contacts: number;
  };
  recentEnrollments: {
    id: number;
    course: { slug: string }
    firstName: string;
    lastName: string;
    courseSlug: string;
    status: string;
    createdAt: string;
  }[];
  recentContacts: {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
  }[];
}

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/stats")
      .then(res => res.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  const stats = [
    { name: "Total Courses", value: String(data?.stats.courses || 0), icon: BookOpen, color: "bg-blue-500" },
    { name: "Active Mentors", value: String(data?.stats.mentors || 0), icon: Users, color: "bg-purple-500" },
    { name: "Enrollments", value: String(data?.stats.enrollments || 0), icon: UserPlus, color: "bg-green-500" },
    { name: "Reviews", value: String(data?.stats.testimonials || 0), icon: MessageSquare, color: "bg-yellow-500" },
  ];

  function timeAgo(dateStr: string) {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="relative overflow-hidden bg-white/80 backdrop-blur-xl border border-card-border p-8 rounded-3xl shadow-sm">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="relative z-10">
          <h1 className="text-3xl font-black font-[var(--font-heading)] mb-2 tracking-tight">
            Welcome back, <span className="text-primary">Admin</span>
          </h1>
          <p className="text-text-muted">Here&apos;s what&apos;s happening with Rato Guras Technology Academy today.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white border border-card-border p-6 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color}/10 rounded-2xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-text-muted text-sm font-semibold mb-1 uppercase tracking-wider">{stat.name}</p>
              <h3 className="text-2xl font-black font-[var(--font-heading)] mb-1">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Enrollments */}
        <div className="lg:col-span-2 bg-white border border-card-border rounded-3xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-card-border flex items-center justify-between">
            <h3 className="font-bold text-lg">Recent Enrollments</h3>
            <Link href="/admin/enrollments" className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
              View All <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="divide-y divide-card-border">
            {(data?.recentEnrollments || []).length === 0 ? (
              <div className="py-12 text-center text-text-muted">
                <UserPlus className="w-8 h-8 mx-auto mb-2 text-primary/30" />
                <p className="text-sm font-bold">No enrollments yet</p>
              </div>
            ) : (
              data?.recentEnrollments.map((en) => (
                <div key={en.id} className="p-4 flex items-center justify-between hover:bg-light-bg/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                      {en.firstName.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{en.firstName} {en.lastName}</p>
                      <p className="text-xs text-text-muted">{en.course?.slug?.replace(/-/g, ' ')}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-text-muted uppercase font-black">{timeAgo(en.createdAt)}</p>
                    <span className={`inline-block px-2 py-0.5 text-[10px] rounded-full font-bold ${en.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                      en.status === 'approved' ? 'bg-green-100 text-green-600' :
                        'bg-blue-100 text-blue-600'
                      }`}>{en.status}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="bg-primary rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-primary/20 group">
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
            <h3 className="text-xl font-black mb-2 font-[var(--font-heading)] relative z-10">Add New Course</h3>
            <p className="text-white/70 text-sm mb-6 relative z-10">Ready to expand the academy? Create a new course curriculum now.</p>
            <Link
              href="/admin/courses/create"
              className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-xl font-bold text-sm hover:shadow-lg transition-all relative z-10 active:scale-95"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white border border-card-border rounded-3xl p-6 shadow-sm">
            <h3 className="font-bold mb-4">Support & Messages</h3>
            <div className="space-y-4">
              {(data?.recentContacts || []).length === 0 ? (
                <p className="text-xs text-text-muted text-center py-4">No messages yet</p>
              ) : (
                data?.recentContacts.map(c => (
                  <div key={c.id} className="flex gap-3 p-3 rounded-2xl hover:bg-light-bg transition-colors border border-transparent hover:border-card-border group cursor-pointer">
                    <div className="w-8 h-8 rounded-lg bg-light-bg group-hover:bg-white flex items-center justify-center flex-shrink-0 transition-colors">
                      <Mail className="w-4 h-4 text-text-muted group-hover:text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-bold truncate">{c.subject || c.message.slice(0, 40)}</p>
                      <p className="text-[10px] text-text-muted">from {c.email}</p>
                    </div>
                  </div>
                ))
              )}
              <Link href="/admin/contacts" className="block text-center text-xs font-bold text-text-muted hover:text-primary pt-2">View all messages</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
