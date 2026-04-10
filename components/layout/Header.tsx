"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '#hero' },
    { label: 'FEATURES', href: '#about' },
    { label: 'PRICING', href: '#pricing' },
    { label: 'REVIEWS', href: '#reviews' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      <header 
        className={`sticky top-0 z-[1000] w-full bg-bg-primary transition-all duration-300 ${scrolled ? 'border-b border-divider' : ''}`}
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="font-bebas text-3xl md:text-4xl text-text-primary tracking-widest mt-1">
              ALPHA <span className="text-accent">FITNESS</span>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((item) => (
              <Link 
                key={item.label} 
                href={item.href}
                className="font-barlow font-semibold text-[15px] text-text-primary hover:text-accent relative group uppercase tracking-[0.05em]"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center">
            <a 
              href="tel:+919871059906" 
              className="flex items-center space-x-2 text-accent font-barlow font-bold text-lg md:text-xl hover:text-accent-hover transition-colors"
            >
              <Phone size={18} fill="currentColor" />
              <span className="hidden md:inline-block tracking-[0.05em]">098710 59906</span>
            </a>
            
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="ml-6 md:hidden text-text-primary hover:text-accent p-1 flex flex-col justify-center gap-1.5"
            >
              <div className={`w-6 h-0.5 bg-current transition-transform duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <div className={`w-6 h-0.5 bg-current transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
              <div className={`w-6 h-0.5 bg-current transition-transform duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </header>
      
      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-bg-primary z-[999] flex flex-col items-center justify-center transition-transform duration-300 md:hidden ${menuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <button 
          className="absolute top-5 right-5 p-2 text-text-secondary hover:text-accent"
          onClick={() => setMenuOpen(false)}
        >
           <div className={`w-8 h-0.5 bg-current transition-transform duration-200 rotate-45 translate-y-2`} />
           <div className={`w-8 h-0.5 bg-current transition-transform duration-200 -rotate-45 -translate-y-2 mt-3`} />
        </button>
        <nav className="flex flex-col items-center space-y-8">
          {navLinks.map((item) => (
            <Link 
              key={item.label} 
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="font-bebas text-5xl text-text-primary hover:text-accent tracking-widest"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
