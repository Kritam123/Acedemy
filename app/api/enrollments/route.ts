import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const enrollments = await prisma.enrollment.findMany({
      include: { course: { select: { title: true, slug: true } } },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(enrollments);
  } catch (error) {
    console.error('Error fetching enrollments:', error);
    return NextResponse.json({ error: 'Failed to fetch enrollments' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const enrollment = await prisma.enrollment.create({
      data: {
        course: { connect: { id: body.courseId } },
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        phone: body.phone,
        mode: body.mode,
        location: body.location,
        currentRole: body.currentRole || '',
        experience: body.experience || '',
        linkedin: body.linkedin || '',
        motivation: body.motivation || '',
        studentImage: body.studentImage || "",
        paymentScreenshot: body.paymentScreenshot || '',
        status: 'PENDING',

      },
    });
    return NextResponse.json(enrollment, { status: 201 });
  } catch (error) {
    console.error('Error creating enrollment:', error);
    return NextResponse.json({ error: 'Failed to create enrollment' }, { status: 500 });
  }
}
