"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import MentorDetailClient from "./MentorDetailClient";

export default function MentorDetailPage() {
  const { slug } = useParams();
  const router = useRouter();
  const [mentor, setMentor] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/mentors/by-slug/${slug}`)
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (!data) { router.push("/mentors"); return; }
        setMentor(data);
        setLoading(false);
      })
      .catch(() => router.push("/mentors"));
  }, [slug, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!mentor) return null;

  return <MentorDetailClient mentor={mentor} />;
}
