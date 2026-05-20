'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, CheckCircle2, ShieldCheck, Terminal, Users } from 'lucide-react';
import GradientText from './ui/GradientText';
import MagneticButton from './ui/MagneticButton';

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const handleDemoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      const topOffset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
      style={{ background: 'var(--gradient-hero)' }}
    >
      {/* Background patterns */}
      <div className="absolute inset-0 mesh-overlay opacity-6 z-0" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#0F1C3F]/40 to-[#0A1428] pointer-events-none" />

      {/* Pulsing Glowing Orbs */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-accent/15 blur-[100px] animate-float" />
      <div className="absolute bottom-[20%] right-[5%] w-[400px] h-[400px] rounded-full bg-accent-alt/15 blur-[110px] animate-float" style={{ animationDelay: '-2s' }} />
      <div className="absolute top-[40%] right-[35%] w-[300px] h-[300px] rounded-full bg-primary-mid/30 blur-[90px] animate-float" style={{ animationDelay: '-4s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Eyebrow badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-6 animate-shimmer bg-[length:200%_auto] bg-gradient-to-r from-accent/10 via-accent/30 to-accent/10"
          >
            <span className="text-sm">✦</span> Backed by IIT BHU & IIM Ahmedabad Alumni
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-bold text-4xl sm:text-5xl xl:text-7xl text-white leading-[1.1] mb-6"
          >
            The Future of Learning <br />
            is <GradientText shimmer className="font-display font-bold">AI-Powered.</GradientText>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-white/70 text-base sm:text-lg max-w-xl mb-8 leading-relaxed"
          >
            Reducate.ai delivers a 360° AI education ecosystem — virtual labs, blockchain certifications, and intelligent assessments — for schools, universities, and enterprises.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10"
          >
            <MagneticButton>
              <a href="#ecosystem" className="btn-primary w-full sm:w-auto px-8 py-3.5 shadow-xl hover:shadow-accent/40 font-bold">
                Start Learning Free <ArrowRight size={18} />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="#contact"
                onClick={handleDemoClick}
                className="btn-outline w-full sm:w-auto bg-white/5 border border-white/20 text-white hover:bg-white hover:text-primary transition-all duration-300 px-8 py-3.5 font-bold"
              >
                <Calendar size={18} /> Book a Demo
              </a>
            </MagneticButton>
          </motion.div>

          {/* Trust Row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-y-3 gap-x-6 text-sm text-white/50 border-t border-white/10 pt-6 w-full lg:max-w-xl"
          >
            <div className="flex items-center gap-1.5">
              <CheckCircle2 size={16} className="text-accent" />
              <span>NSDC Certified</span>
            </div>
            <span className="text-white/20 hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 size={16} className="text-accent" />
              <span>Forbes 200</span>
            </div>
            <span className="text-white/20 hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 size={16} className="text-accent" />
              <span>ET Times 40 Under 40</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          {/* Orbital spin graphic */}
          <div className="absolute w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] opacity-10 pointer-events-none z-0">
            <svg viewBox="0 0 200 200" className="w-full h-full text-accent animate-[spin_40s_linear_infinite]">
              <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="8 8" />
            </svg>
          </div>

          {/* Floating cards */}
          <div className="flex flex-col gap-6 w-full max-w-sm sm:max-w-md relative z-10 mt-6 lg:mt-0">
            {/* Card 1 */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="card-glass p-5 border border-white/10 flex items-center justify-between shadow-2xl backdrop-blur-md"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-accent/10 text-accent">
                  <Users size={24} />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">10,000+ Learners Active</div>
                  <div className="text-white/40 text-xs">Real-time upskilling global network</div>
                </div>
              </div>
              <svg viewBox="0 0 100 30" className="w-20 h-8 text-accent stroke-current fill-none">
                <path d="M0,25 Q15,5 30,20 T60,10 T90,20 L100,5" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: -0.5 }}
              className="card-glass border border-white/10 p-5 shadow-2xl relative overflow-hidden backdrop-blur-md"
            >
              <div className="absolute top-2 right-2 bg-gradient-to-r from-accent to-accent-alt text-[9px] text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                Powered by GPT-4
              </div>
              <div className="flex items-center gap-2 mb-3.5">
                <Terminal size={18} className="text-accent-alt" />
                <span className="text-white/70 text-xs font-semibold tracking-wider uppercase">AI Interviewer</span>
              </div>
              <div className="bg-black/40 rounded-lg p-3 font-mono text-[11px] leading-relaxed text-left text-green-400 border border-white/5">
                <div className="flex items-center gap-1 mb-1">
                  <span className="text-white/30">&gt;</span>
                  <span>Analyzing system design solution...</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-white/30">&gt;</span>
                  <span>Evaluation: 9.4/10. Great horizontal scaling!</span>
                  <span className="w-1.5 h-3.5 bg-green-400 inline-block animate-pulse" />
                </div>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: -1 }}
              className="card-glass p-5 border border-white/10 flex items-center gap-4 shadow-2xl backdrop-blur-md"
            >
              <div className="p-2.5 rounded-xl bg-accent-warm/10 text-accent-warm">
                <ShieldCheck size={24} />
              </div>
              <div>
                <div className="text-white font-bold text-sm flex items-center gap-1.5">
                  Blockchain Certificate
                </div>
                <div className="text-accent-warm text-xs font-semibold flex items-center gap-1">
                  NSDC Verified ✓
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bouncing Chevron */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 cursor-pointer z-10 text-white/40 hover:text-white transition-colors hidden sm:block"
        onClick={() => {
          const target = document.querySelector('#stats');
          if (target) {
            const topOffset = target.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({
              top: topOffset,
              behavior: 'smooth',
            });
          }
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-7 h-7"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </motion.div>
    </section>
  );
}
