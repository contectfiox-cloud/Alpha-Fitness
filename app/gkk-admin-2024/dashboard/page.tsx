import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import prisma from '@/lib/prisma';
import LeadTable from '@/components/admin/LeadTable';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard({
  searchParams,
}: {
  searchParams: { page?: string, search?: string }
}) {
  const session = await getSession();
  
  if (!session.isLoggedIn) {
    redirect('/gkk-admin-2024');
  }

  const page = parseInt(searchParams?.page || '1', 10);
  const search = searchParams?.search || '';
  const limit = 50;
  
  let leads: any[] = [];
  let total = 0;
  
  try {
    const where = search ? {
      OR: [
        { name: { contains: search, mode: 'insensitive' as any } },
        { phone: { contains: search } },
      ],
    } : {};

    leads = await prisma.lead.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    });
    total = await prisma.lead.count({ where });
  } catch (err) {
     console.error("Prisma query failed:", err);
  }

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary p-6 md:p-12">
      <div className="max-w-[1280px] mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-6">
          <div>
            <h1 className="font-bebas text-5xl tracking-widest mt-1">
              ADMIN <span className="text-accent">DASHBOARD</span>
            </h1>
            <p className="font-inter text-text-secondary mt-2 uppercase text-xs tracking-widest">
              Secure Lead Management Portal
            </p>
          </div>
          
          <div className="flex gap-4">
            <a
              href="/api/admin/export"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-surface border border-divider px-8 py-4 font-barlow font-bold text-sm tracking-widest uppercase hover:border-accent hover:text-accent transition-colors shadow-[4px_4px_0px_#2A2A2A] hover:shadow-[6px_6px_0px_#CC0000] active:translate-y-1 active:shadow-none"
            >
              Export data
            </a>
          </div>
        </header>

        <LeadTable 
          initialLeads={JSON.parse(JSON.stringify(leads))} 
          total={total} 
          page={page} 
          limit={limit} 
        />
      </div>
    </div>
  );
}
