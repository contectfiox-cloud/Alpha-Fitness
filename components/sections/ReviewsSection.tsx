"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Damini Kumar",
    text: "Great gym with a very positive vibe. Well-maintained equipment, clean space, and a motivating environment. Trainers are supportive and knowledgeable, and they actually guide you properly instead of just supervising. Feels safe, energetic.",
  },
  {
    id: 2,
    name: "Sujata K",
    text: "This gym is an excellent place to exercise. It has good quality equipment, a positive and friendly atmosphere and enough space for all kinds of workouts. Also the zumba class here is really great. It keeps me motivated and consistent.",
  },
  {
    id: 3,
    name: "Sunita Thapa",
    text: "Alfa fitness Gym is the best and most economical gym around. The trainers are excellent for both gym workouts and Zumba. The atmosphere is very friendly, comfortable and motivating for both girls and boys. Highly recommended!!!!",
  },
  {
    id: 4,
    name: "Neha Neha",
    text: "I’ve been going to this gym for a while now and I can honestly say it’s one of the best experiences I’ve had. The gym is clean, well-maintained, and has all the equipment you need for every type of workout—whether it’s strength training or cardio.",
  },
  {
    id: 5,
    name: "Chanda Prajapati",
    text: "Best Gym in my colony and Thank you, Coach, for pushing me beyond my limits and showing me that I am capable of achieving more than I ever thought possible..👍🏻",
  },
  {
    id: 6,
    name: "Hozaifa Uzair",
    text: "Alpha Gym is a great place for anyone serious about improving their fitness, it is is equipped with modern machines and has a motivating atmosphere. Trainer Chahal saab is knowledgeable, supportive, and always ready to guide you properly.",
  },
  {
    id: 7,
    name: "Kunal Kunal",
    text: "In our area best and clean gym ever i see Affordable gym, Daily cardio session, weight training and the gym owner is very polite and very good experience 💪❤️. once give a chance to make you healthy.",
  },
  {
    id: 8,
    name: "Rahul Thambi",
    text: "To be very honest, it’s been almost 4 months, I have been going gym with Alpha fitness.. Wow, it’s a great experience and I may suggest, at least come and take a trial.",
  }
];

export default function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1); 

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 1000 : -1000,
      opacity: 0,
    })
  };

  return (
    <section id="reviews" className="w-full py-20 md:py-32 bg-bg-primary overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 lg:mb-20 space-y-6">
          <div>
            <h2 className="font-barlow font-bold text-4xl md:text-[48px] text-text-primary uppercase tracking-widest border-l-4 border-accent pl-6 leading-[1.1]">
              PROOF OF <br /> PERFORMANCE
            </h2>
          </div>
          
          <div className="flex space-x-4">
            <button 
              onClick={handlePrev}
              className="w-12 h-12 flex items-center justify-center bg-surface border border-divider hover:border-accent hover:bg-accent hover:bg-opacity-10 transition-colors duration-200"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-6 h-6 text-text-primary" />
            </button>
            <button 
              onClick={handleNext}
              className="w-12 h-12 flex items-center justify-center bg-surface border border-divider hover:border-accent hover:bg-accent hover:bg-opacity-10 transition-colors duration-200"
              aria-label="Next review"
            >
              <ChevronRight className="w-6 h-6 text-text-primary" />
            </button>
          </div>
        </div>

        <div className="relative h-[550px] sm:h-[400px] md:h-[320px] lg:h-[280px] w-full">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "tween", duration: 0.4, ease: "easeInOut" },
                opacity: { duration: 0.2 }
              }}
              className="absolute inset-0 w-full"
            >
              <div className="bg-surface border border-divider p-6 sm:p-10 flex flex-col justify-center h-full">
                <div className="flex flex-col flex-1">
                  <div className="flex space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="font-inter text-text-primary text-lg md:text-xl leading-relaxed italic mb-6">
                    &quot;{testimonials[currentIndex].text}&quot;
                  </p>
                  <h4 className="font-barlow font-bold text-lg text-accent uppercase tracking-[0.1em]">
                    {testimonials[currentIndex].name}
                  </h4>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Pagination Ticks */}
        <div className="flex justify-center mt-8 space-x-3">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`w-10 h-1.5 transition-colors duration-300 ${idx === currentIndex ? 'bg-accent' : 'bg-[#444]'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
