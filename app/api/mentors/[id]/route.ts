import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.mentor.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting mentor:', error);
    return NextResponse.json({ error: 'Failed to delete mentor' }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const mentor = await prisma.mentor.update({
      where: { id },
      data: {
        name: body.name,
        title: body.title,
        role: body.role,
        bio: body.bio,
      },
    });
    return NextResponse.json(mentor);
  } catch (error) {
    console.error('Error updating mentor:', error);
    return NextResponse.json({ error: 'Failed to update mentor' }, { status: 500 });
  }
}
