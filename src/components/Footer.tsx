'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { X, Linkedin, Instagram, Youtube, Github } from 'lucide-react';
import GradientText from './ui/GradientText';

const PRODUCTS = [
  { label: 'Coding Jr', href: '#ecosystem' },
  { label: 'Coding Pro', href: '#ecosystem' },
  { label: 'ItsCredible', href: '#ecosystem' },
  { label: 'Planto.ai', href: '#ecosystem' },
];

const COMPANY = [
  { label: 'About Us', href: '#about' },
  { label: 'Our Team', href: '#about' },
  { label: 'Careers', href: '#contact' },
  { label: 'Press & Media', href: '#recognition' },
  { label: 'Blog', href: '#home' },
  { label: 'Contact', href: '#contact' },
];

const INSTITUTIONS = [
  { label: 'School Partners', href: '#audience' },
  { label: 'University CoE', href: '#audience' },
  { label: 'Enterprise Upskilling', href: '#audience' },
  { label: 'Book a Demo', href: '#contact' },
  { label: 'NSDC Certification', href: '#recognition' },
];

const SOCIALS = [
  { icon: X, href: 'https://twitter.com', name: 'Twitter/X' },
  { icon: Linkedin, href: 'https://linkedin.com', name: 'LinkedIn' },
  { icon: Instagram, href: 'https://instagram.com', name: 'Instagram' },
  { icon: Youtube, href: 'https://youtube.com', name: 'YouTube' },
  { icon: Github, href: 'https://github.com', name: 'GitHub' },
];

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const columnVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut' as const,
      },
    },
  };

  return (
    <footer className="bg-surface-dark text-white border-t border-white/10 relative z-10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12"
        >
          {/* Column 1 - Brand Info */}
          <motion.div variants={columnVariants} className="lg:col-span-5 flex flex-col items-start text-left">
            {/* Logo */}
            <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-2 group mb-5">
              <div className="relative w-8 h-8">
                <svg viewBox="0 0 100 100" className="w-full h-full text-accent rotate-[45deg]">
                  <polygon
                    points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeDasharray="10, 5"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-accent-alt rounded-full" />
                </div>
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-white flex items-baseline select-none">
                reducate
                <sup className="text-xs font-semibold ml-0.5">
                  <GradientText className="font-sans">.ai</GradientText>
                </sup>
              </span>
            </a>
            
            <div className="text-accent-warm text-xs font-bold font-sans tracking-wide uppercase mb-3">
              From India. For the World.
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-6">
              AI-powered 360° learning ecosystem for schools, universities & enterprises. Delivering virtual labs, agentic verification, and adaptive paths.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4 select-none">
              {SOCIALS.map((social, s) => {
                const Icon = social.icon;
                return (
                  <a
                    key={s}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-white/5 border border-white/5 text-white/60 hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-all"
                    aria-label={social.name}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Column 2 - Products */}
          <motion.div variants={columnVariants} className="lg:col-span-2 text-left">
            <h4 className="font-display font-bold text-sm tracking-wider uppercase mb-5 text-white/90">Products</h4>
            <ul className="space-y-3 font-sans text-sm">
              {PRODUCTS.map((prod, p) => (
                <li key={p}>
                  <a
                    href={prod.href}
                    onClick={(e) => handleNavClick(e, prod.href)}
                    className="text-white/55 hover:text-accent transition-colors font-medium"
                  >
                    {prod.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3 - Company */}
          <motion.div variants={columnVariants} className="lg:col-span-2 text-left">
            <h4 className="font-display font-bold text-sm tracking-wider uppercase mb-5 text-white/90">Company</h4>
            <ul className="space-y-3 font-sans text-sm">
              {COMPANY.map((item, c) => (
                <li key={c}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-white/55 hover:text-accent transition-colors font-medium"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4 - For Institutions */}
          <motion.div variants={columnVariants} className="lg:col-span-3 text-left">
            <h4 className="font-display font-bold text-sm tracking-wider uppercase mb-5 text-white/90">Institutions</h4>
            <ul className="space-y-3 font-sans text-sm">
              {INSTITUTIONS.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-white/55 hover:text-accent transition-colors font-medium"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-sans text-white/40">
          <div className="text-center md:text-left">
            © 2025 Reducate.ai. All Rights Reserved. Varanasi, India.
          </div>
          <div className="flex items-center gap-6 select-none">
            <a href="#privacy" className="hover:text-accent transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#terms" className="hover:text-accent transition-colors">Terms of Use</a>
            <span>|</span>
            <a href="#refund" className="hover:text-accent transition-colors">Refund Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
