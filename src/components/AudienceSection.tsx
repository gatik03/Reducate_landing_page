'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, School, Building2, Briefcase, ArrowRight } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';

const AUDIENCES = [
  {
    title: 'Students',
    description: 'From first lines of code to job-ready AI skills — we guide every learner.',
    linkText: 'Start Learning',
    icon: GraduationCap,
    gradient: 'from-[#00C6FF]/10 to-[#1A3A7A]/10',
    border: 'border-[#00C6FF]/20',
    hoverBorder: 'hover:border-[#00C6FF]/60',
    iconColor: 'text-[#00C6FF]',
    href: '#ecosystem',
  },
  {
    title: 'Schools & Educators',
    description: 'Plug-and-play AI curriculum with teacher dashboards and student analytics.',
    linkText: 'Enable Your School',
    icon: School,
    gradient: 'from-[#7B5CFA]/10 to-purple-600/10',
    border: 'border-[#7B5CFA]/20',
    hoverBorder: 'hover:border-[#7B5CFA]/60',
    iconColor: 'text-[#7B5CFA]',
    href: '#contact',
  },
  {
    title: 'Universities',
    description: 'Launch branded Centers of Excellence in AI & Data Science with full support.',
    linkText: 'Partner With Us',
    icon: Building2,
    gradient: 'from-[#F59E0B]/10 to-orange-500/10',
    border: 'border-[#F59E0B]/20',
    hoverBorder: 'hover:border-[#F59E0B]/60',
    iconColor: 'text-[#F59E0B]',
    href: '#contact',
  },
  {
    title: 'Enterprises',
    description: 'Upskill your workforce with Planto.ai and track ROI from day one.',
    linkText: 'Upskill Your Team',
    icon: Briefcase,
    gradient: 'from-[#0F1C3F]/10 to-[#1A3A7A]/20',
    border: 'border-[#0F1C3F]/10',
    hoverBorder: 'hover:border-[#1A3A7A]/40',
    iconColor: 'text-[#1A3A7A]',
    href: '#contact',
  },
];

export default function AudienceSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.93 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const topOffset = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({
          top: topOffset,
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <section id="audience" className="section-padding bg-surface relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal direction="up">
            <span className="section-label text-accent block mb-3 font-semibold">
              WHO WE SERVE
            </span>
            <h2 className="section-title mb-4 leading-tight">
              Built for Every Stage of the Learning Journey
            </h2>
          </ScrollReveal>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {AUDIENCES.map((audience, i) => {
            const Icon = audience.icon;
            
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className={`group relative rounded-3xl overflow-hidden p-8 sm:p-10 border bg-gradient-to-br ${audience.gradient} ${audience.border} ${audience.hoverBorder} shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between min-h-[260px] sm:min-h-[280px] text-left`}
              >
                {/* Top content */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`${audience.iconColor} transition-transform duration-300 group-hover:scale-110`}>
                      <Icon size={44} strokeWidth={1.5} />
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover:bg-accent transition-colors" />
                  </div>
                  
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-primary mb-3">
                    {audience.title}
                  </h3>
                  <p className="text-text-muted text-sm sm:text-base leading-relaxed max-w-sm mb-6">
                    {audience.description}
                  </p>
                </div>

                {/* Bottom link CTA */}
                <div>
                  <a
                    href={audience.href}
                    onClick={(e) => handleLinkClick(e, audience.href)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-accent-alt transition-colors group/link cursor-pointer"
                  >
                    {audience.linkText}
                    <ArrowRight size={15} className="transition-transform group-hover/link:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
