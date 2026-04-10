import { Dumbbell, Music, ArrowUpRight, Flame, Heart } from 'lucide-react';

const disciplines = [
  { name: 'Gym', icon: Dumbbell, desc: 'State-of-the-art equipment for raw strength and bodybuilding.' },
  { name: 'Dance', icon: Music, desc: 'High-energy choreography to move with rhythm and power.' },
  { name: 'Gymnastics', icon: ArrowUpRight, desc: 'Master body control, agility, and explosive movement.' },
  { name: 'Muay Thai', icon: Flame, desc: 'The art of eight limbs. Striking, clinching, and discipline.' },
  { name: 'Yoga', icon: Heart, desc: 'Flexibility, breathwork, and ironclad mental focus.' },
];

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-20 md:py-32 bg-bg-secondary border-t border-divider">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          <div className="flex-1">
            <h2 className="font-barlow font-bold text-4xl md:text-[48px] text-text-primary uppercase tracking-widest mb-6 border-l-4 border-accent pl-6 leading-[1.1]">
              BEYOND A <br /> NORMAL GYM
            </h2>
            <p className="font-inter text-text-secondary text-lg leading-relaxed mb-6">
              Alpha Fitness Gym is not a typical neighborhood gym. We are a multi-discipline training institution operating at the intersection of raw athleticism and community culture. 
            </p>
            <p className="font-inter text-text-secondary text-lg leading-relaxed mb-8">
              Whether you want to build raw strength, master striking, or enhance your flexibility, we have world-class facilities and elite trainers to push you beyond your limits.
            </p>
            <div className="w-24 h-1 bg-accent mb-8"></div>
          </div>
          
          <div className="flex-[1.5]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {disciplines.map((d) => {
                const Icon = d.icon;
                return (
                  <div key={d.name} className="bg-surface p-8 border border-divider hover:border-accent transition-colors duration-200 group">
                    <Icon className="w-10 h-10 text-text-secondary group-hover:text-accent mb-6 transition-colors duration-200" />
                    <h3 className="font-barlow font-bold text-2xl text-text-primary uppercase tracking-[0.05em] mb-3">{d.name}</h3>
                    <p className="font-inter text-text-secondary">{d.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
