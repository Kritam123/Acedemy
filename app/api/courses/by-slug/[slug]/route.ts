import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const course = await prisma.course.findFirst({
      where: { slug },
      include: { modules: { include: { lessons: true } } },
    });
    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }
    // Parse JSON strings
    const c = course as any;
    const parsed = {
      ...c,
      whoIsFor: Array.isArray(c.whoIsFor) ? c.whoIsFor : JSON.parse(c.whoIsFor || '[]'),
      requirements: Array.isArray(c.requirements) ? c.requirements : JSON.parse(c.requirements || '[]'),
      outcomes: Array.isArray(c.outcomes) ? c.outcomes : JSON.parse(c.outcomes || '[]'),
      downloads: Array.isArray(c.downloads) ? c.downloads : JSON.parse(c.downloads || '[]'),
      modules: c.modules?.map((m: any) => ({
        ...m,
        lessons: m.lessons,
      })) || [],
    };
    return NextResponse.json(parsed);
  } catch (error) {
    console.error('Error fetching course:', error);
    return NextResponse.json({ error: 'Failed to fetch course' }, { status: 500 });
  }
}
