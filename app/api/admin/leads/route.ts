import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  const session = await getSession();
  
  if (!session.isLoggedIn) {
    return NextResponse.json({ success: false, message: "Unauthorized." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1', 10);
  const limit = parseInt(searchParams.get('limit') || '50', 10);
  const search = searchParams.get('search') || '';
  const skip = (page - 1) * limit;

  try {
    const where = search ? {
      OR: [
        { name: { contains: search } },
        { phone: { contains: search } },
      ],
    } : {};

    const leads = await prisma.lead.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    });
    const total = await prisma.lead.count({ where });

    return NextResponse.json({ leads, total, page, limit }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error fetching leads." }, { status: 500 });
  }
}
