import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const mentor = await prisma.mentor.findFirst({ where: { slug } });
    if (!mentor) {
      return NextResponse.json({ error: 'Mentor not found' }, { status: 404 });
    }
    const parsed = {
      ...mentor,
      expertise: JSON.parse(mentor.expertise),
      skills: JSON.parse(mentor.skills),
      experience: JSON.parse(mentor.experience),
      achievements: JSON.parse(mentor.achievements),
      testimonials: JSON.parse(mentor.testimonials),
      courseSlugs: JSON.parse(mentor.courseSlugs),
    };
    return NextResponse.json(parsed);
  } catch (error) {
    console.error('Error fetching mentor:', error);
    return NextResponse.json({ error: 'Failed to fetch mentor' }, { status: 500 });
  }
}
