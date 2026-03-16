"use client";

import { useEffect, useState } from "react";
import MentorCard from "@/components/MentorCard";
import SectionWrapper, { SectionHeader } from "@/components/SectionWrapper";

export default function MentorsPage() {
  const [mentorsList, setMentorsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/mentors")
      .then(r => r.json())
      .then(data => { setMentorsList(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <SectionWrapper id="mentors" variant="light">
      <SectionHeader
        badge="Our Mentors"
        title="Learn From The Best"
        description="Our instructors are industry professionals with years of real-world experience."
        light
      />
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mentorsList.map((mentor, index) => (
            <MentorCard key={mentor.slug} mentor={mentor} index={index} />
          ))}
        </div>
      )}
    </SectionWrapper>
  );
}
