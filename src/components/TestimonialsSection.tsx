'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from './ui/ScrollReveal';

const TESTIMONIALS = [
  {
    quote: "Coding Jr transformed our school's computer lab into an AI learning hub. Students love it.",
    name: 'Rajesh Verma',
    role: 'Principal, Delhi Public School, Varanasi',
    stars: 5,
    initials: 'RV',
  },
  {
    quote: 'The AI Interviewer gave me 10x more practice than any coaching class. I cracked my first tech interview.',
    name: 'Priya Agarwal',
    role: 'B.Tech Student, BHU',
    stars: 5,
    initials: 'PA',
  },
  {
    quote: 'Planto.ai reduced our HR onboarding time by 60%. The agentic workflows are genuinely impressive.',
    name: 'Ankit Sharma',
    role: 'CHRO, Mid-size Tech Enterprise',
    stars: 5,
    initials: 'AS',
  },
  {
    quote: 'ItsCredible eliminated certificate fraud at our university. Blockchain verification is a game changer.',
    name: 'Dr. Meena Rao',
    role: 'Dean, Academic Affairs, IIIT Allahabad',
    stars: 5,
    initials: 'MR',
  },
  {
    quote: 'Our CoE powered by Coding Pro placed 87% of students in AI roles within 3 months of graduation.',
    name: 'Prof. S.K. Tiwari',
    role: 'HOD CS, Banaras Hindu University',
    stars: 5,
    initials: 'ST',
  },
];

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = right, -1 = left

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 4000);

    return () => clearInterval(timer);
  }, [index]);

  const handleNext = () => {
    setDirection(1);
    setIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
  };

  const handleDotClick = (i: number) => {
    setDirection(i > index ? 1 : -1);
    setIndex(i);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring' as const, stiffness: 280, damping: 28 },
        opacity: { duration: 0.25 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      transition: {
        x: { type: 'spring' as const, stiffness: 280, damping: 28 },
        opacity: { duration: 0.25 },
      },
    }),
  };

  return (
    <section
      id="testimonials"
      className="section-padding bg-surface-dark text-white overflow-hidden relative z-10"
    >
      {/* Decorative SVG quote symbol in background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 z-0 select-none">
        <span className="font-display text-[26rem] sm:text-[34rem] font-bold bg-gradient-to-b from-accent to-accent-alt bg-clip-text text-transparent leading-none -translate-y-16">
          “
        </span>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Header */}
        <div className="mb-14">
          <ScrollReveal direction="up">
            <span className="section-label text-accent block mb-3 font-semibold">
              WHAT THEY SAY
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white">
              Trusted by Learners, Institutions & Enterprises
            </h2>
          </ScrollReveal>
        </div>

        {/* Carousel Container */}
        <div className="min-h-[220px] sm:min-h-[200px] flex items-center justify-center relative px-2 sm:px-6">
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full flex flex-col items-center gap-6"
            >
              {/* Testimonial body */}
              <blockquote className="text-white/80 font-sans italic text-base sm:text-xl leading-relaxed max-w-2xl">
                &ldquo;{TESTIMONIALS[index].quote}&rdquo;
              </blockquote>

              {/* User row */}
              <div className="flex flex-col sm:flex-row items-center gap-3.5 mt-2">
                {/* Circular Initials Placeholder */}
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-accent to-accent-alt flex items-center justify-center text-white font-display font-bold text-sm tracking-wide shadow-md shrink-0 select-none">
                  {TESTIMONIALS[index].initials}
                </div>

                <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                  <div className="text-white font-bold text-sm sm:text-base font-display">
                    {TESTIMONIALS[index].name}
                  </div>
                  <div className="text-white/40 text-xs sm:text-sm font-sans mt-0.5">
                    {TESTIMONIALS[index].role}
                  </div>
                </div>

                {/* Stars */}
                <div className="flex items-center gap-0.5 text-accent-warm sm:ml-4 text-sm select-none">
                  {Array.from({ length: TESTIMONIALS[index].stars }).map((_, s) => (
                    <span key={s}>★</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Manual Dot Navigation */}
        <div className="flex items-center justify-center gap-3 mt-10 select-none">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => handleDotClick(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                index === i ? 'bg-accent w-6' : 'bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
