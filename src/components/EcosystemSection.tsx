'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';

const TABS = [
  { id: 'codingjr', name: 'Coding Jr' },
  { id: 'codingpro', name: 'Coding Pro' },
  { id: 'itscredible', name: 'ItsCredible' },
  { id: 'planto', name: 'Planto.ai' },
];

export default function EcosystemSection() {
  const [activeTab, setActiveTab] = useState('codingjr');

  const renderVisual = (tabId: string) => {
    switch (tabId) {
      case 'codingjr':
        return (
          <div className="card-glass border border-white/10 p-5 rounded-2xl w-full max-w-sm sm:max-w-md h-[280px] sm:h-[320px] flex flex-col justify-between overflow-hidden shadow-2xl relative">
            {/* Window bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
              <span className="text-[10px] text-white/40 font-mono">student_workspace.py</span>
              <div className="w-8" />
            </div>
            
            {/* Editor Workspace */}
            <div className="flex-1 grid grid-cols-12 gap-3 pt-3 font-mono text-[10px] sm:text-xs">
              {/* File tree */}
              <div className="col-span-3 border-r border-white/5 pr-2 flex flex-col gap-1.5 text-white/40 text-left">
                <span className="text-white/80">📂 main</span>
                <span className="pl-2.5 text-accent font-semibold">🐍 game.py</span>
                <span className="pl-2.5">assets/</span>
                <span className="pl-2.5">styles.css</span>
              </div>
              {/* Code lines */}
              <div className="col-span-9 flex flex-col gap-1 text-left pl-1">
                <div className="text-white/40">1  <span className="text-pink-400">import</span> coding_jr_ai <span className="text-pink-400">as</span> ai</div>
                <div className="text-white/40">2</div>
                <div className="text-white/40">3  <span className="text-blue-400">def</span> <span className="text-yellow-400">create_game</span>():</div>
                <div className="text-white/40">4      player = ai.<span className="text-green-300">Sprite</span>(<span className="text-orange-300">"astronaut"</span>)</div>
                <div className="text-white/40">5      player.scale = <span className="text-purple-300">1.5</span></div>
                <div className="text-white/40">6      player.<span className="text-yellow-400">on_click</span>(jump)</div>
                <div className="text-white/40">7      ai.<span className="text-green-300">start_loop</span>()</div>
              </div>
            </div>

            {/* Run Output */}
            <div className="bg-black/50 border border-white/5 rounded-lg p-2.5 font-mono text-[9px] sm:text-[10px] text-left">
              <div className="text-green-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span>Console output: Game compiled successfully.</span>
              </div>
              <div className="text-white/60">🚀 Active preview window launched. Frames: 60 FPS.</div>
            </div>
          </div>
        );
      case 'codingpro':
        return (
          <div className="card-glass border border-white/10 p-5 rounded-2xl w-full max-w-sm sm:max-w-md h-[280px] sm:h-[320px] flex flex-col justify-between overflow-hidden shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs text-white/70 font-semibold uppercase tracking-wider">BHU CoE Portal</span>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-[9px] text-accent font-bold font-sans">Live Analytics</span>
              </div>
            </div>
            
            {/* Stats display */}
            <div className="grid grid-cols-2 gap-3 my-3">
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 text-left">
                <span className="text-[9px] text-white/40 uppercase block mb-1">Active Batch</span>
                <span className="text-base sm:text-lg font-bold text-white font-display">120 Students</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 text-left">
                <span className="text-[9px] text-white/40 uppercase block mb-1">CoE Labs Ran</span>
                <span className="text-base sm:text-lg font-bold text-white font-display">14,250 Labs</span>
              </div>
            </div>

            {/* SVG Graph mockup */}
            <div className="flex-1 relative flex flex-col justify-end">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                <div className="text-[9px] text-white/40">Lab Submissions Trend (30 Days)</div>
              </div>
              <svg viewBox="0 0 300 80" className="w-full h-[70px] text-accent fill-none stroke-current">
                <path
                  d="M0,75 Q30,40 60,65 T120,35 T180,55 T240,20 T300,45"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="drop-shadow-[0_0_8px_currentColor]"
                />
                <path d="M0,75 Q30,40 60,65 T120,35 T180,55 T240,20 T300,45 L300,80 L0,80 Z" fill="url(#gradient-pro)" opacity="0.1" />
                <defs>
                  <linearGradient id="gradient-pro" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        );
      case 'itscredible':
        return (
          <div className="card-glass border border-white/10 p-5 rounded-2xl w-full max-w-sm sm:max-w-md h-[280px] sm:h-[320px] flex flex-col justify-between overflow-hidden shadow-2xl relative bg-radial-gradient from-accent-alt/10 via-transparent to-transparent">
            {/* Header branding */}
            <div className="flex items-start justify-between border-b border-white/10 pb-4">
              <div className="text-left">
                <h4 className="text-white font-bold text-sm tracking-tight font-display">Secure Digital Credential</h4>
                <p className="text-[9px] text-white/40">Issued via ItsCredible Platform</p>
              </div>
              {/* NSDC badge representation */}
              <div className="border border-accent-warm/40 bg-accent-warm/10 rounded px-2 py-0.5 text-[8px] font-bold text-accent-warm">
                NSDC Certified
              </div>
            </div>

            {/* Certificate Details */}
            <div className="flex-1 flex flex-col justify-center gap-2.5 my-4 text-left">
              <span className="text-[9px] text-white/40 uppercase block">Recipient</span>
              <div className="text-white font-display font-bold text-base tracking-wide border-b border-white/5 pb-1">
                Priya Agarwal
              </div>
              <div className="flex justify-between items-center text-[10px] text-white/60">
                <span>Certification in AI Foundations</span>
                <span className="text-accent font-semibold">Grade: A+</span>
              </div>
            </div>

            {/* Blockchain block indicator */}
            <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex items-center justify-between">
              <div className="text-left">
                <span className="text-[8px] text-white/30 uppercase block mb-0.5">Blockchain Tx Hash</span>
                <span className="font-mono text-[9px] text-white/60">0x7B5C...FA2025</span>
              </div>
              {/* Simple QR Code placeholder */}
              <div className="w-10 h-10 bg-white p-1 rounded shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full text-black">
                  <path d="M0,0 h30 v30 h-30 z M70,0 h30 v30 h-30 z M0,70 h30 v30 h-30 z M40,40 h20 v20 h-20 z" fill="currentColor" />
                  <path d="M20,10 h10 v10 h-10 z M80,10 h10 v10 h-10 z M20,80 h10 v10 h-10 z M50,50 h10 v10 h-10 z" fill="currentColor" />
                  <path d="M35,15 h5 v5 h-5 z M15,35 h5 v5 h-5 z M75,45 h5 v5 h-5 z M45,75 h5 v5 h-5 z" fill="currentColor" />
                </svg>
              </div>
            </div>
          </div>
        );
      case 'planto':
        return (
          <div className="card-glass border border-white/10 p-5 rounded-2xl w-full max-w-sm sm:max-w-md h-[280px] sm:h-[320px] flex flex-col justify-between overflow-hidden shadow-2xl relative">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs text-white/70 font-semibold uppercase tracking-wider">Enterprise Copilot Studio</span>
              <span className="text-[9px] bg-accent/20 text-accent font-bold px-2 py-0.5 rounded-full uppercase">Planto v2.0</span>
            </div>

            {/* Workflow Canvas */}
            <div className="flex-1 flex flex-col items-center justify-center relative gap-4 my-2">
              {/* Visual nodes */}
              <div className="flex items-center gap-4 z-10 w-full justify-around">
                {/* Node 1 */}
                <div className="bg-[#0A1428] border border-white/15 p-2 px-3 rounded-lg text-left shadow-lg">
                  <span className="text-[8px] text-white/30 block">TRIGGER</span>
                  <span className="text-[10px] text-white font-medium font-sans">Resume Uploaded</span>
                </div>
                {/* Arrow */}
                <svg className="w-10 h-4 text-accent animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 40 16">
                  <path d="M0,8 H36 M30,3 L37,8 L30,13" strokeWidth="2" strokeLinecap="round" />
                </svg>
                {/* Node 2 */}
                <div className="bg-[#0A1428] border border-accent/40 p-2 px-3 rounded-lg text-left shadow-lg relative">
                  <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent rounded-full animate-ping" />
                  <span className="text-[8px] text-accent block font-bold">AI AGENT ACTION</span>
                  <span className="text-[10px] text-white font-medium font-sans">Screen & Score Solution</span>
                </div>
              </div>

              {/* Connecting lines background */}
              <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
                <svg width="100%" height="100%" className="text-white">
                  <line x1="20%" y1="50%" x2="80%" y2="50%" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                </svg>
              </div>
            </div>

            {/* Bottom Status bar */}
            <div className="bg-black/50 border border-white/5 rounded-lg p-2.5 font-mono text-[9px] text-left">
              <span className="text-white/40 block">Running execution logs:</span>
              <div className="text-accent flex items-center gap-1 mt-0.5">
                <span>⚡ Workflow automated 87 files matching schema. Savings: 14.5 hrs.</span>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const getTabData = (tabId: string) => {
    switch (tabId) {
      case 'codingjr':
        return {
          badge: 'For K-12 Schools',
          title: 'Bring AI & Coding to Every Classroom',
          description:
            'Coding Jr enables schools to offer structured, engaging coding and AI curricula from Grade 1 onwards — with animated lessons, gamified challenges, and teacher dashboards.',
          features: [
            'Animated video lessons',
            'Scratch to Python progression',
            'Teacher analytics & progress metrics',
            'School white-label branding',
          ],
          cta: 'Explore Coding Jr',
          href: '#contact',
        };
      case 'codingpro':
        return {
          badge: 'For Universities',
          title: 'Launch a Center of Excellence in AI & Data Science',
          description:
            'Coding Pro partners with universities to deploy industry-aligned AI and Data Science programs — complete with virtual labs, AI assessments, and placement support.',
          features: [
            'University-branded Center of Excellence',
            'Industry curriculum co-design',
            'In-browser virtual coding labs',
            'Direct placement cell integration',
          ],
          cta: 'Partner With Us',
          href: '#contact',
        };
      case 'itscredible':
        return {
          badge: 'For Institutions & HR Teams',
          title: 'Agentic HR Meets Blockchain Credentialing',
          description:
            'ItsCredible automates credential issuance, verification, and HR workflows using AI agents — eliminating fraud, reducing manual effort, and giving learners portable, verified achievements.',
          features: [
            'Blockchain-secured digital certificates',
            'NSDC integration and Skill India mapping',
            'Agentic HR automation & review workflows',
            'Instant 1-click credential verification',
          ],
          cta: 'See ItsCredible',
          href: '#contact',
        };
      case 'planto':
        return {
          badge: 'For Enterprises',
          title: 'The Enterprise AI OS for Copilots & Automation',
          description:
            'Planto.ai is an enterprise-grade AI operating system that lets organizations deploy intelligent copilots, automate workflows, and upskill teams — all from one platform.',
          features: [
            'No-code visual AI copilot builder',
            'Workflow automations and data connectors',
            'Upskilling modules with verified ROI',
            'Secure custom AI LLM deployments',
          ],
          cta: 'Try Planto.ai',
          href: '#contact',
        };
      default:
        return null;
    }
  };

  const activeData = getTabData(activeTab)!;

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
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
      id="ecosystem"
      className="section-padding bg-surface-dark text-white relative z-10 overflow-hidden"
    >
      {/* Background glowing orb */}
      <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-accent-alt/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal direction="up">
            <span className="section-label text-accent block mb-3 font-semibold">
              OUR ECOSYSTEM
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-6">
              One Group. Four Powerful Platforms.
            </h2>
            <p className="text-white/60 text-base sm:text-lg leading-relaxed">
              Each product is independently powerful. Together, they form a complete AI-education OS.
            </p>
          </ScrollReveal>
        </div>

        {/* Tab Selector Bar */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex border-b border-white/10 mb-12 overflow-x-auto scrollbar-none snap-x snap-mandatory justify-start lg:justify-center">
            <div className="flex gap-2 sm:gap-6 min-w-max pb-1">
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-4 py-3 font-display font-bold text-base sm:text-lg transition-colors cursor-pointer snap-start ${
                      isActive ? 'text-white' : 'text-white/50 hover:text-white/80'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute inset-0 bg-gradient-to-r from-accent/10 to-accent-alt/10 rounded-t-lg -z-10" />
                    )}
                    <span className={isActive ? 'gradient-text font-bold' : ''}>{tab.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="ecosystemUnderline"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent to-accent-alt"
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Tab Content Panel */}
        <div className="min-h-[460px] sm:min-h-[420px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full"
            >
              {/* Text column */}
              <div className="lg:col-span-7 text-left flex flex-col items-start">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/5 border border-white/15 text-accent-alt uppercase tracking-wider mb-5">
                  {activeData.badge}
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white mb-4 leading-tight">
                  {activeData.title}
                </h3>
                <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6">
                  {activeData.description}
                </p>

                {/* Features Bullets */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 mb-8 w-full">
                  {activeData.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                      <span className="text-white/80 text-sm font-sans">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <a
                  href={activeData.href}
                  onClick={handleCtaClick}
                  className="btn-primary flex items-center gap-2 group hover:shadow-accent-alt/30 transition-all font-semibold"
                >
                  {activeData.cta}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              {/* Visual column */}
              <div className="lg:col-span-5 flex items-center justify-center">
                {renderVisual(activeTab)}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
