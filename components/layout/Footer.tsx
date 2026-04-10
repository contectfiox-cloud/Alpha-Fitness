export default function Footer() {
  return (
    <footer className="w-full bg-bg-primary border-t border-divider pt-12 md:pt-20">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 mb-12 flex flex-col md:flex-row justify-between gap-8 md:gap-16">
        <div className="flex-1">
          <h2 className="font-bebas text-4xl text-text-primary tracking-widest mb-6 mt-1">
            ALPHA <span className="text-accent">FITNESS</span>
          </h2>
          <p className="font-inter text-text-secondary text-base leading-relaxed mb-6 max-w-md">
            Raw athleticism and community culture under one roof. Train seriously in a world-class environment designed for results.
          </p>
          <div className="font-barlow font-semibold text-lg text-text-primary space-y-2 uppercase tracking-[0.05em]">
            <p>Mon - Sat: 6:00 AM - 10:00 PM</p>
            <p>Sunday: Closed</p>
          </div>
        </div>
        
        <div className="flex-1 max-w-sm">
          <h3 className="font-barlow font-bold text-2xl text-text-primary uppercase tracking-[0.05em] mb-6">Location</h3>
          <p className="font-inter text-text-secondary text-base mb-6">
            GKK BUILDING, FIRST FLOOR, <br />
            ANDREWS GANJ EXTENSION, OPP. HUDCO PLACE, <br />
            NEW DELHI - 110049
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <a href="tel:+919871059906" className="inline-block px-8 py-3 bg-transparent border-2 border-accent text-accent font-barlow font-bold text-lg uppercase tracking-wide hover:bg-accent hover:text-text-primary transition-colors duration-150 transform hover:-translate-y-1 shadow-[4px_4px_0px_#CC0000] hover:shadow-[6px_6px_0px_#FFFFFF]">
              CALL NOW
            </a>
            <a href="https://www.instagram.com/alphafitnessdelhi/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              <span className="font-barlow font-bold tracking-widest uppercase">Follow Us</span>
            </a>
          </div>
        </div>
      </div>
      
      {/* Map Embed - 0 border radius globally enforced */}
      <div className="w-full h-[320px] overflow-hidden bg-surface relative">
        <iframe
          src="https://maps.google.com/maps?width=100%25&amp;height=320&amp;hl=en&amp;q=GKK%20BUILDING,%20FIRST%20FLOOR,%20ANDREWS%20GANJ%20EXTENSION,%20OPP.%20HUDCO%20PLACE,%20NEW%20DELHI%20-110049&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
          width="100%"
          height="100%"
          style={{ border: 0, display: 'block' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Alpha Fitness Gym Location"
        />
      </div>
      
      {/* Copyright Bar */}
      <div className="w-full bg-bg-secondary py-6 border-t border-divider">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-inter text-sm text-text-secondary">
            <a href="/gkk-admin-2024" className="hover:text-text-primary transition-colors cursor-default" title="Staff Login">©</a> {new Date().getFullYear()} Alpha Fitness Gym. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
