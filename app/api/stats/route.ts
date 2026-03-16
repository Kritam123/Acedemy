import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const [coursesCount, mentorsCount, enrollmentsCount, testimonialsCount, contactsCount] = await Promise.all([
      prisma.course.count(),
      prisma.mentor.count(),
      prisma.enrollment.count(),
      prisma.testimonial.count(),
      prisma.contact.count(),
    ]);

    const recentEnrollments = await prisma.enrollment.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
    });

    const recentContacts = await prisma.contact.findMany({
      orderBy: { createdAt: 'desc' },
      take: 3,
    });

    return NextResponse.json({
      stats: {
        courses: coursesCount,
        mentors: mentorsCount,
        enrollments: enrollmentsCount,
        testimonials: testimonialsCount,
        contacts: contactsCount,
      },
      recentEnrollments,
      recentContacts,
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
