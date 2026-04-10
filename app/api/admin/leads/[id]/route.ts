import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import prisma from '@/lib/prisma';

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getSession();
  
  if (!session.isLoggedIn) {
    return NextResponse.json({ success: false, message: "Unauthorized." }, { status: 401 });
  }

  const id = parseInt(params.id, 10);
  if (isNaN(id)) {
    return NextResponse.json({ success: false, message: "Invalid ID." }, { status: 400 });
  }

  try {
    await prisma.lead.delete({
      where: { id },
    });
    return NextResponse.json({ success: true, message: "Lead deleted successfully." }, { status: 200 });
  } catch (error) {
    console.error("Delete lead error:", error);
    return NextResponse.json({ success: false, message: "Error deleting lead." }, { status: 500 });
  }
}
