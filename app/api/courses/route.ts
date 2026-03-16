import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Refresh trigger
export async function GET() {
  try {
    const courses = await prisma.course.findMany({
      include: { modules: { include: { lessons: true } } },
      orderBy: { createdAt: 'desc' },
    });

    // Parse JSON string fields back to arrays if they are stored as strings (standard for some setups)
    const parsed = courses.map((c: any) => ({
      ...c,
      whoIsFor: Array.isArray(c.whoIsFor) ? c.whoIsFor : JSON.parse(c.whoIsFor || '[]'),
      requirements: Array.isArray(c.requirements) ? c.requirements : JSON.parse(c.requirements || '[]'),
      outcomes: Array.isArray(c.outcomes) ? c.outcomes : JSON.parse(c.outcomes || '[]'),
      downloads: Array.isArray(c.downloads) ? c.downloads : JSON.parse(c.downloads || '[]'),
    }));

    return NextResponse.json(parsed);
  } catch (error) {
    console.error('Error fetching courses:', error);
    return NextResponse.json({ error: 'Failed to fetch courses' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const course = await prisma.course.create({
      data: {
        slug: body.slug,
        title: body.title,
        shortDescription: body.shortDescription || body.subtitle || '',
        description: body.description,
        category: body.category,
        price: body.price,
        duration: body.duration,
        level: body.level,
        language: body.language || 'English',
        certificate: body.certificate ?? true,
        projects: parseInt(body.projects) || 0,
        rating: parseFloat(body.rating) || 0,
        students: parseInt(body.students) || 0,
        instructor: body.instructor,
        instructorSlug: body.instructorSlug,
        image: body.image,
        outcomes: body.outcomes || [],
        requirements: body.requirements || [],
        targetAudience: body.targetAudience || body.whoIsFor || [],
      },
    });
    return NextResponse.json(course, { status: 201 });
  } catch (error) {
    console.error('Error creating course:', error);
    return NextResponse.json({ error: 'Failed to create course' }, { status: 500 });
  }
}
