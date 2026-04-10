import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import prisma from '@/lib/prisma';

export async function GET() {
  const session = await getSession();
  
  if (!session.isLoggedIn) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: 'desc' },
    });

    let csvContent = "ID,Name,Phone,Submitted At\n";
    leads.forEach((lead) => {
      const dateStr = new Date(lead.createdAt).toISOString();
      const safeName = lead.name.replace(/"/g, '""');
      csvContent += `${lead.id},"${safeName}","${lead.phone}",${dateStr}\n`;
    });

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="alpha-leads-${new Date().toISOString().split('T')[0]}.csv"`,
      },
    });
  } catch (error) {
    return new NextResponse("Error generating export", { status: 500 });
  }
}
