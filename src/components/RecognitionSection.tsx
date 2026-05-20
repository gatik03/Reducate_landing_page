'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Shield } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';

const AWARDS = [
  {
    title: 'ET Times 40 Under 40',
    publication: 'Economic Times',
    description: 'Recognized for innovation and entrepreneurial impact in AI-education.',
    icon: Trophy,
    iconColor: 'text-[#F59E0B]',
    borderColor: 'border-amber-100',
    shadowColor: 'hover:shadow-amber-100/50',
  },
  {
    title: 'Forbes 200',
    publication: 'Forbes India',
    description: "Named among India's 200 most promising and disruptive emerging companies.",
    icon: Award,
    iconColor: 'text-[#00C6FF]',
    borderColor: 'border-cyan-100',
    shadowColor: 'hover:shadow-cyan-100/50',
  },
  {
    title: 'NSDC Certified',
    publication: 'Skill India',
    description: 'National Skill Development Corporation — officially certified learning platform.',
    icon: Shield,
    iconColor: 'text-[#7B5CFA]',
    borderColor: 'border-purple-100',
    shadowColor: 'hover:shadow-purple-100/50',
  },
];

const LOGOS = [
  'Economic Times',
  'Forbes India',
  'NSDC / Skill India',
  'IIT BHU',
  'IIM Ahmedabad',
  'YourStory',
  'Inc42',
];

export default function RecognitionSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.93 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section id="recognition" className="section-padding bg-white relative z-10 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal direction="up">
            <span className="section-label text-accent-warm block mb-3 font-semibold">
              RECOGNITION & PRESS
            </span>
            <h2 className="section-title mb-4 leading-tight">
              Acknowledged by the Best
            </h2>
          </ScrollReveal>
        </div>

        {/* Awards Cards Row */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
        >
          {AWARDS.map((award, i) => {
            const Icon = award.icon;
            
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className={`flex flex-col items-center text-center p-8 bg-surface/50 border ${award.borderColor} rounded-2xl shadow-sm hover:shadow-xl ${award.shadowColor} transition-all duration-300 hover:-translate-y-1`}
              >
                <div className={`p-4 rounded-full bg-white shadow-sm ${award.iconColor} mb-6 shrink-0`}>
                  <Icon size={32} />
                </div>
                
                <h3 className="font-display font-bold text-lg sm:text-xl text-primary">
                  {award.title}
                </h3>
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider block mt-1 mb-4">
                  {award.publication}
                </span>
                <p className="text-text-muted text-sm sm:text-base leading-relaxed font-sans">
                  {award.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Featured In Ticker */}
        <div className="border-t border-gray-100 pt-12 text-center">
          <span className="text-[10px] sm:text-xs font-bold text-text-muted uppercase tracking-widest block mb-8 font-sans">
            As Featured In
          </span>

          {/* Infinite ticker wrapper */}
          <div className="relative w-full overflow-hidden py-4 select-none">
            {/* Gradients to fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

            {/* Scrolling loop container */}
            <div className="flex w-max gap-12 sm:gap-24 animate-infinite-scroll">
              {/* First loop of items */}
              {LOGOS.map((logo, i) => (
                <div
                  key={`logo-1-${i}`}
                  className="font-display font-bold text-lg sm:text-2xl text-[#1A3A7A]/30 tracking-tight hover:text-[#00C6FF]/60 transition-colors"
                >
                  {logo}
                </div>
              ))}
              {/* Second duplicate loop of items */}
              {LOGOS.map((logo, i) => (
                <div
                  key={`logo-2-${i}`}
                  className="font-display font-bold text-lg sm:text-2xl text-[#1A3A7A]/30 tracking-tight hover:text-[#00C6FF]/60 transition-colors"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
