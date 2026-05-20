'use client';

import React from 'react';
import { Cpu, Building2, Globe, ArrowRight } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';

export default function AboutSection() {
  return (
    <section id="about" className="section-padding bg-surface overflow-hidden relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          
          {/* Left Column - Visual Cluster */}
          <div className="lg:col-span-5 relative w-full flex items-center justify-center min-h-[380px] sm:min-h-[450px]">
            <ScrollReveal direction="left" className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-square">
              {/* Floating Badge (Top-Left) */}
              <div className="absolute -top-3 -left-3 sm:-top-6 sm:-left-6 z-20 px-4 py-2 rounded-full text-white bg-gradient-to-r from-accent-warm to-yellow-500 font-sans text-xs font-extrabold uppercase tracking-wider shadow-lg animate-float">
                ET 40 Under 40
              </div>

              {/* Main Card */}
              <div className="w-[88%] aspect-square rounded-3xl shadow-2xl bg-gradient-to-br from-primary to-primary-mid p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative border border-white/5">
                {/* SVG Brain/Circuit Pattern Background */}
                <div className="absolute inset-0 opacity-10 pointer-events-none p-4">
                  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="w-full h-full text-white">
                    <path d="M50 10 C30 10 20 25 20 45 C20 65 35 75 50 90 C65 75 80 65 80 45 C80 25 70 10 50 10 Z" strokeWidth="1.5" strokeDasharray="3 3" />
                    <circle cx="50" cy="45" r="15" strokeWidth="1" />
                    <line x1="50" y1="10" x2="50" y2="30" strokeWidth="1" />
                    <line x1="50" y1="60" x2="50" y2="90" strokeWidth="1" />
                    <path d="M35 45 H65" strokeWidth="1" />
                    <circle cx="35" cy="45" r="2" fill="currentColor" />
                    <circle cx="65" cy="45" r="2" fill="currentColor" />
                    <circle cx="50" cy="20" r="2.5" fill="currentColor" />
                    <circle cx="50" cy="70" r="2.5" fill="currentColor" />
                  </svg>
                </div>
                
                {/* Top Details */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-white/40 text-xs font-semibold uppercase tracking-widest">Est. 2019</span>
                  <div className="w-2.5 h-2.5 bg-accent rounded-full" />
                </div>

                {/* Main Text */}
                <div className="relative z-10 mt-auto">
                  <h3 className="font-display font-bold text-white text-2xl sm:text-3xl leading-snug">
                    IIT BHU + IIM Ahmedabad
                  </h3>
                  <p className="text-white/60 text-xs sm:text-sm font-sans mt-2 font-medium">
                    Founders Alumni & Academic Leadership Heritage
                  </p>
                </div>
              </div>

              {/* Overlapping Small Card (Bottom-Right) */}
              <div className="absolute -bottom-4 right-0 sm:right-[-20px] w-[62%] bg-white rounded-2xl shadow-2xl p-4 sm:p-5 border border-gray-100 flex items-start gap-3 z-10 animate-float" style={{ animationDelay: '-3s' }}>
                <div className="p-2 rounded-xl bg-accent/10 text-accent shrink-0">
                  <Globe size={18} />
                </div>
                <div>
                  <div className="text-[9px] font-extrabold uppercase tracking-wider text-accent-warm mb-0.5">Press Spotlight</div>
                  <div className="text-primary font-bold text-xs sm:text-sm leading-snug">
                    Forbes 200 Emerging Companies
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column - Text Content */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="right">
              {/* Section Tag */}
              <span className="section-label text-accent-warm block mb-3 font-semibold">
                OUR STORY
              </span>

              {/* Title */}
              <h2 className="section-title mb-6 leading-tight">
                Built at the Intersection of AI, Education & Innovation
              </h2>

              {/* Paragraphs */}
              <div className="space-y-4 text-text-muted text-sm sm:text-base leading-relaxed mb-8">
                <p>
                  Founded in 2019 by IIT BHU and IIM Ahmedabad alumni, Reducate.ai was born with a singular mission — to make future-ready education accessible to every learner in India and beyond.
                </p>
                <p>
                  From K-12 classrooms to enterprise boardrooms, our AI-powered ecosystem bridges critical skill gaps through intelligent learning, real-world practice, and blockchain-verified credentials.
                </p>
                <p>
                  Recognized by ET Times and Forbes, we're building India's most comprehensive EdTech group — one that doesn't just teach, but transforms.
                </p>
              </div>

              {/* Mini Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 pt-6 border-t border-gray-200/60">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Cpu size={16} className="text-accent-alt shrink-0" />
                    <span className="font-bold text-primary text-sm font-display">AI-Native</span>
                  </div>
                  <p className="text-xs text-text-muted">Personalized models tailored for optimized learning.</p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Building2 size={16} className="text-accent shrink-0" />
                    <span className="font-bold text-primary text-sm font-display">Institutional</span>
                  </div>
                  <p className="text-xs text-text-muted">Enterprise scale suitable for top universities.</p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Globe size={16} className="text-accent-warm shrink-0" />
                    <span className="font-bold text-primary text-sm font-display">Recognized</span>
                  </div>
                  <p className="text-xs text-text-muted">NSDC certified and validated credentials.</p>
                </div>
              </div>

              {/* Meet Team Link */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 font-semibold text-primary hover:text-accent-alt transition-colors group cursor-pointer text-sm"
              >
                Meet Our Team
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
