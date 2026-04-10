"use client";

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Trash2, Phone, Search } from 'lucide-react';

export default function LeadTable({ 
  initialLeads, 
  total, 
  page, 
  limit 
}: { 
  initialLeads: any[], 
  total: number, 
  page: number, 
  limit: number 
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [isDeleting, setIsDeleting] = useState<number | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (searchTerm) {
      params.set('search', searchTerm);
    } else {
      params.delete('search');
    }
    params.set('page', '1');
    router.push(`?${params.toString()}`);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this lead?")) return;
    
    setIsDeleting(id);
    try {
      const res = await fetch(`/api/admin/leads/${id}`, { method: 'DELETE' });
      if (res.ok) {
        router.refresh();
      } else {
        alert("Failed to delete lead.");
      }
    } catch (err) {
      alert("Error deleting lead.");
    } finally {
      setIsDeleting(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <form onSubmit={handleSearch} className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Search by name or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-surface border border-divider p-4 pl-12 text-text-primary focus:outline-none focus:border-accent font-inter"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
          <button type="submit" className="hidden">Search</button>
        </form>

        <p className="font-inter text-text-secondary">
          Showing {initialLeads.length} of {total} total leads
        </p>
      </div>

      <div className="w-full overflow-x-auto bg-surface border border-divider">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-divider bg-[#151515]">
              <th className="p-4 font-barlow font-bold uppercase tracking-widest text-sm text-text-secondary">Name</th>
              <th className="p-4 font-barlow font-bold uppercase tracking-widest text-sm text-text-secondary">Phone Number</th>
              <th className="p-4 font-barlow font-bold uppercase tracking-widest text-sm text-text-secondary">Date</th>
              <th className="p-4 font-barlow font-bold uppercase tracking-widest text-sm text-text-secondary text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {initialLeads.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-12 text-center text-text-secondary font-inter">
                  No leads found matching your criteria.
                </td>
              </tr>
            ) : (
              initialLeads.map((lead: any) => (
                <tr key={lead.id} className="border-b border-divider hover:bg-[#111111] transition-colors">
                  <td className="p-4">
                    <div className="font-inter font-bold text-text-primary">{lead.name}</div>
                    <div className="text-[10px] text-text-secondary uppercase tracking-tighter mt-1">ID: {lead.id}</div>
                  </td>
                  <td className="p-4 font-inter text-accent font-medium">
                    <a href={`tel:${lead.phone}`} className="hover:underline flex items-center gap-2">
                      <Phone size={14} />
                      {lead.phone}
                    </a>
                  </td>
                  <td className="p-4 font-inter text-text-secondary text-sm">
                    {new Date(lead.createdAt).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleDelete(lead.id)}
                      disabled={isDeleting === lead.id}
                      className="text-text-secondary hover:text-accent p-2 transition-colors disabled:opacity-50"
                      title="Delete Lead"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {total > limit && (
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={() => {
              const params = new URLSearchParams(searchParams);
              params.set('page', (page - 1).toString());
              router.push(`?${params.toString()}`);
            }}
            disabled={page <= 1}
            className="p-3 border border-divider hover:border-accent disabled:opacity-30 transition-colors"
          >
            PREV
          </button>
          <span className="font-bebas text-xl tracking-widest text-text-primary">
            PAGE {page} OF {Math.ceil(total / limit)}
          </span>
          <button
            onClick={() => {
              const params = new URLSearchParams(searchParams);
              params.set('page', (page + 1).toString());
              router.push(`?${params.toString()}`);
            }}
            disabled={page >= Math.ceil(total / limit)}
            className="p-3 border border-divider hover:border-accent disabled:opacity-30 transition-colors"
          >
            NEXT
          </button>
        </div>
      )}
    </div>
  );
}
