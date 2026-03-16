import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.course.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting course:', error);
    return NextResponse.json({ error: 'Failed to delete course' }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const course = await prisma.course.update({
      where: { id },
      data: {
        title: body.title,
        category: body.category,
        level: body.level,
        price: body.price,
        duration: body.duration,
      },
    });
    return NextResponse.json(course);
  } catch (error) {
    console.error('Error updating course:', error);
    return NextResponse.json({ error: 'Failed to update course' }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    if (body.featured === true) {
      // Unfeatured all other courses first
      await prisma.course.updateMany({
        where: { id: { not: id } },
        data: { featured: false },
      });
    }

    const course = await prisma.course.update({
      where: { id },
      data: { featured: body.featured },
    });

    return NextResponse.json(course);
  } catch (error) {
    console.error('Error toggling featured:', error);
    return NextResponse.json({ error: 'Failed to toggle featured' }, { status: 500 });
  }
}
