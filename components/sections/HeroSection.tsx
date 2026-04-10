export default function HeroSection() {
  return (
    <section id="hero" className="relative w-full h-[calc(100vh-64px)] md:h-[calc(100vh-80px)] min-h-[520px] sm:min-h-[600px] flex items-center justify-center overflow-hidden bg-bg-primary">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity grayscale"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/20 to-transparent"></div>
      
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 md:px-8 lg:px-12 flex flex-col items-start justify-center">
        <div className="overflow-hidden mb-4 md:mb-6">
          <h1 className="font-bebas text-[50px] sm:text-[60px] md:text-[90px] lg:text-[110px] text-text-primary leading-[1] md:leading-[0.9] tracking-[0.04em] translate-y-0 opacity-100 transition-all duration-700 ease-out">
            TRAIN WITH <br />
            <span className="text-accent">NO EXCUSES</span>
          </h1>
        </div>
        
        <p className="font-inter text-text-secondary text-lg md:text-xl max-w-lg mb-8 md:mb-10 opacity-100 transition-all duration-700 delay-150 ease-out">
          Gym, Dance, Gymnastics, Muay Thai, and Yoga. Raw athleticism and community culture under one roof.
        </p>
        
        <div className="opacity-100 transition-all duration-700 delay-300 ease-out">
          <a href="#contact" className="inline-block px-10 py-5 bg-accent text-text-primary font-barlow font-bold text-xl uppercase tracking-[0.05em] hover:bg-accent-hover transition-colors duration-150 transform hover:-translate-y-1 shadow-[4px_4px_0px_#FFFFFF] hover:shadow-[6px_6px_0px_#FFFFFF]">
            JOIN NOW
          </a>
        </div>
      </div>
    </section>
  );
}
