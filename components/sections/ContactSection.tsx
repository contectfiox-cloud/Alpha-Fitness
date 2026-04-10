"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';

type FormData = {
  name: string;
  phone: string;
};

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  
  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        throw new Error("Failed to submit");
      }
      
      setSubmitted(true);
    } catch (err) {
      setError("Something went wrong. Please try again or message us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full py-20 md:py-32 bg-bg-secondary border-t border-divider relative">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-20">
          <div className="flex-[1.2]">
            <h2 className="font-barlow font-bold text-4xl md:text-[48px] text-text-primary uppercase tracking-widest mb-6 border-l-4 border-accent pl-6 leading-[1.1]">
              GET IN <br /> THE RING
            </h2>
            <p className="font-inter text-text-secondary text-lg leading-relaxed mb-10 max-w-lg">
              Leave your details below and one of our trainers will contact you to schedule your free trial session. No commitments.
            </p>
            
            <div className="bg-surface p-6 sm:p-8 md:p-12 border border-divider">
              {submitted ? (
                <div className="py-10 flex flex-col items-center justify-center text-center animate-pulse">
                  <div className="w-16 h-1 bg-accent mb-8"></div>
                  <h3 className="font-bebas text-3xl sm:text-4xl md:text-5xl text-text-primary tracking-widest mb-4">
                    WE'LL BE IN TOUCH.<br />
                    <span className="text-accent">GET READY.</span>
                  </h3>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-6">
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="name" className="font-barlow font-bold text-sm text-text-secondary uppercase tracking-[0.1em]">Full Name</label>
                    <input 
                      id="name"
                      type="text" 
                      className={`w-full bg-[#1A1A1A] text-text-primary font-inter border ${errors.name ? 'border-accent' : 'border-divider'} p-4 focus:outline-none focus:border-accent transition-colors`}
                      placeholder="e.g. Rahul Sharma"
                      {...register("name", { required: "Name is required" })}
                    />
                    {errors.name && <span className="font-inter text-accent text-sm">{errors.name.message}</span>}
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="phone" className="font-barlow font-bold text-sm text-text-secondary uppercase tracking-[0.1em]">Phone Number</label>
                    <input 
                      id="phone"
                      type="tel" 
                      className={`w-full bg-[#1A1A1A] text-text-primary font-inter border ${errors.phone ? 'border-accent' : 'border-divider'} p-4 focus:outline-none focus:border-accent transition-colors`}
                      placeholder="e.g. 9876543210"
                      {...register("phone", { 
                        required: "Phone number is required",
                        pattern: {
                          value: /^[6-9]\d{9}$/,
                          message: "Please enter a valid 10-digit Indian mobile number."
                        }
                      })}
                    />
                    {errors.phone && <span className="font-inter text-accent text-sm">{errors.phone.message}</span>}
                  </div>
                  
                  {error && (
                    <div className="font-inter text-accent text-sm bg-accent/10 border border-accent p-3">
                      {error}
                    </div>
                  )}

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full mt-4 bg-accent text-text-primary font-barlow font-bold text-xl uppercase tracking-widest py-5 hover:bg-accent-hover transition-colors duration-150 shadow-[4px_4px_0px_#FFFFFF] hover:shadow-[6px_6px_0px_#FFFFFF] transform hover:-translate-y-1 active:translate-y-0 active:shadow-[2px_2px_0px_#FFFFFF] disabled:opacity-50 disabled:hover:-translate-y-0 disabled:hover:shadow-[4px_4px_0px_#FFFFFF] disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'PROCESSING...' : 'CLAIM YOUR FREE TRIAL'}
                  </button>
                </form>
              )}
            </div>
          </div>
          
          <div className="flex-1 hidden lg:flex flex-col justify-end">
            <div className="border-4 border-divider p-10 h-full flex flex-col justify-between">
              <h3 className="font-bebas text-5xl text-divider tracking-widest">COMMITMENT<br/>IS A<br/>CHOICE</h3>
              <div className="w-16 h-1 bg-divider"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
