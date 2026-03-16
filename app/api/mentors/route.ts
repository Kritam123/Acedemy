import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const mentors = await prisma.mentor.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(mentors);
  } catch (error) {
    console.error('Error fetching mentors:', error);
    return NextResponse.json({ error: 'Failed to fetch mentors' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const mentor = await prisma.mentor.create({
      data: {
        slug: body.slug,
        name: body.name,
        role: body.role,
        expertise: body.expertise || [],
        bio: body.bio,
        image: body.image,
        linkedin: body.linkedin,
        github: body.github,
        experience: body.experience || [],
        courseSlugs: body.courseSlugs || [],
        achievements: body.achievements || [],
        philosophy: body.philosophy,
      },
    });
    return NextResponse.json(mentor, { status: 201 });
  } catch (error) {
    console.error('Error creating mentor:', error);
    return NextResponse.json({ error: 'Failed to create mentor' }, { status: 500 });
  }
}
