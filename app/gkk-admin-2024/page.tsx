"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password }),
      });
      
      if (res.ok) {
        router.push('/gkk-admin-2024/dashboard');
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.message || "Invalid password");
      }
    } catch {
      setError("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-surface p-8 border border-divider">
        <h1 className="font-bebas text-4xl text-text-primary text-center tracking-widest mb-8">
          ALPHA <span className="text-accent">ADMIN</span>
        </h1>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="font-barlow font-bold text-text-secondary uppercase tracking-[0.1em] text-sm">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#1A1A1A] border border-divider p-4 text-text-primary focus:outline-none focus:border-accent"
              required
            />
          </div>
          
          {error && <p className="text-accent text-sm font-inter">{error}</p>}
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent text-text-primary font-barlow font-bold uppercase tracking-widest py-4 hover:bg-accent-hover transition-colors"
          >
            {loading ? 'AUTHENTICATING...' : 'ACCESS SECURE ZONE'}
          </button>
        </form>
      </div>
    </div>
  );
}
