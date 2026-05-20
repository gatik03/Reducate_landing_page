'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Mic, ShieldCheck, Route, Play, LayoutDashboard } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';

const FEATURES = [
  {
    title: 'Virtual Coding Labs',
    description: 'Write, run, and debug code directly in the browser — zero setup, instant feedback, multiple languages.',
    icon: Terminal,
    color: 'cyan', // bg-cyan-100/80 text-cyan-600
  },
  {
    title: 'AI Interviewer',
    description: 'Practice job interviews with an AI that asks real questions, evaluates answers, and gives detailed feedback.',
    icon: Mic,
    color: 'violet', // bg-violet-100/80 text-violet-600
  },
  {
    title: 'Blockchain Certificates',
    description: 'NSDC-certified credentials secured on blockchain — tamper-proof, instantly verifiable, globally shareable.',
    icon: ShieldCheck,
    color: 'amber', // bg-amber-100/80 text-amber-600
  },
  {
    title: 'Personalized Learning Paths',
    description: "AI analyzes each learner's pace and goals to generate custom curricula that adapt in real time.",
    icon: Route,
    color: 'cyan',
  },
  {
    title: 'Animated Content Engine',
    description: 'Engaging animated video lessons, interactive quizzes, and gamified challenges keep learners hooked.',
    icon: Play,
    color: 'violet',
  },
  {
    title: 'Institutional Dashboard',
    description: 'Admins and educators get a 360° view — enrollments, progress, assessments, and analytics in one place.',
    icon: LayoutDashboard,
    color: 'amber',
  },
];

const getColorClasses = (color: string) => {
  switch (color) {
    case 'cyan':
      return {
        iconBg: 'bg-[#00C6FF]/10 text-[#00C6FF]',
        borderHover: 'hover:border-[#00C6FF]/50',
      };
    case 'violet':
      return {
        iconBg: 'bg-[#7B5CFA]/10 text-[#7B5CFA]',
        borderHover: 'hover:border-[#7B5CFA]/50',
      };
    case 'amber':
      return {
        iconBg: 'bg-[#F59E0B]/10 text-[#F59E0B]',
        borderHover: 'hover:border-[#F59E0B]/50',
      };
    default:
      return {
        iconBg: 'bg-gray-100 text-gray-600',
        borderHover: 'hover:border-gray-300',
      };
  }
};

export default function FeaturesSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section id="features" className="section-padding bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal direction="up">
            <span className="section-label text-accent-warm block mb-3 font-semibold">
              PLATFORM CAPABILITIES
            </span>
            <h2 className="section-title mb-4 leading-tight">
              Everything You Need to Learn, Assess & Grow
            </h2>
          </ScrollReveal>
        </div>

        {/* Feature Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {FEATURES.map((feature, i) => {
            const styles = getColorClasses(feature.color);
            const Icon = feature.icon;
            
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className={`card-hover p-6 rounded-2xl border border-gray-100 bg-white flex flex-col items-start text-left shadow-sm ${styles.borderHover}`}
              >
                {/* Icon wrapper */}
                <div className={`p-3.5 rounded-xl ${styles.iconBg} mb-5 shrink-0`}>
                  <Icon size={24} />
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-lg sm:text-xl text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed font-sans">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
