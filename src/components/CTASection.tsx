'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ShieldAlert, CheckCircle, Mail, Phone, Loader2 } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';
import MagneticButton from './ui/MagneticButton';

export default function CTASection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    organization: '',
    role: 'Student',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormState({ name: '', email: '', organization: '', role: 'Student' });
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-28 relative overflow-hidden z-10 text-white text-center"
      style={{ background: 'linear-gradient(135deg, #0F1C3F 0%, #1A3A7A 50%, #1A1040 100%)' }}
    >
      {/* Mesh grid overlay */}
      <div className="absolute inset-0 mesh-overlay opacity-5 pointer-events-none" />

      {/* Decorative Orbs */}
      <div className="absolute top-[10%] left-[15%] w-[250px] h-[250px] rounded-full bg-accent/10 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[15%] w-[300px] h-[300px] rounded-full bg-accent-alt/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-[40%] left-[45%] w-[200px] h-[200px] rounded-full bg-accent-warm/5 blur-[80px] pointer-events-none" />

      {/* Subtle Scan Line */}
      <div className="absolute inset-x-0 h-[2px] bg-white/5 animate-scan pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Marketing Message & Action Buttons */}
          <div className="lg:col-span-7 text-left flex flex-col items-start">
            <ScrollReveal direction="left">
              <span className="section-label text-accent block mb-3 font-semibold">
                GET STARTED
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-6 leading-tight">
                Ready to Build <br className="hidden sm:inline" /> the Future of Learning?
              </h2>
              <p className="text-white/70 text-sm sm:text-base lg:text-lg mb-8 leading-relaxed max-w-xl">
                Join 10,000+ learners, 500+ institutions, and forward-thinking enterprises already transforming with Reducate.ai.
              </p>

              {/* 3 CTA Options */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 w-full sm:w-auto mb-10 select-none">
                <MagneticButton>
                  <a href="#ecosystem" className="btn-primary w-full px-7 py-3 text-sm font-bold shadow-lg hover:shadow-accent/30">
                    Get Started Free
                  </a>
                </MagneticButton>
                
                <MagneticButton>
                  <button
                    onClick={() => {
                      const formEl = document.getElementById('lead-form');
                      formEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className="btn-outline w-full bg-white/5 border border-white/20 text-white hover:bg-white hover:text-primary transition-all duration-300 px-7 py-3 text-sm font-bold"
                  >
                    <Calendar size={16} /> Book a Demo
                  </button>
                </MagneticButton>

                <MagneticButton>
                  <button
                    onClick={() => {
                      setFormState(prev => ({ ...prev, role: 'University Administration' }));
                      const formEl = document.getElementById('lead-form');
                      formEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className="btn-warm w-full px-7 py-3 text-sm font-bold shadow-lg hover:shadow-amber-500/20"
                  >
                    Partner With Us
                  </button>
                </MagneticButton>
              </div>

              {/* Support detail */}
              <div className="flex flex-col sm:flex-row gap-x-6 gap-y-2.5 text-xs text-white/50 border-t border-white/10 pt-6 w-full max-w-xl">
                <div className="flex items-center gap-1.5">
                  <Mail size={14} className="text-accent" />
                  <span>hello@reducate.ai</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone size={14} className="text-accent" />
                  <span>+91-88002-39029</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Premium Lead Form */}
          <div className="lg:col-span-5 w-full flex items-center justify-center">
            <ScrollReveal direction="scale" className="w-full max-w-md">
              <div
                id="lead-form"
                className="card-glass border border-white/10 p-6 sm:p-8 shadow-2xl relative backdrop-blur-md text-left"
              >
                <h3 className="font-display font-bold text-xl text-white mb-1.5">Get in Touch</h3>
                <p className="text-white/55 text-xs mb-6">Receive personalized details for your academic group or enterprise.</p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-accent/15 border border-accent/30 rounded-xl p-6 text-center flex flex-col items-center gap-4"
                  >
                    <CheckCircle size={44} className="text-accent" />
                    <div>
                      <h4 className="font-display font-bold text-white text-base">Request Received!</h4>
                      <p className="text-white/60 text-xs mt-1.5 leading-relaxed">
                        Our platform onboarding agents will contact you within 24 hours.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4.5">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-white/60 mb-1.5" htmlFor="name">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-accent transition-all placeholder-white/20"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-white/60 mb-1.5" htmlFor="email">
                        Work/Student Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-accent transition-all placeholder-white/20"
                        placeholder="john@organization.com"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-white/60 mb-1.5" htmlFor="org">
                        Institution / Company
                      </label>
                      <input
                        type="text"
                        id="org"
                        required
                        value={formState.organization}
                        onChange={(e) => setFormState({ ...formState, organization: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-accent transition-all placeholder-white/20"
                        placeholder="IIT BHU / Reducate Corp"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-white/60 mb-1.5" htmlFor="role">
                        Select Core Focus
                      </label>
                      <select
                        id="role"
                        value={formState.role}
                        onChange={(e) => setFormState({ ...formState, role: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-sm text-white focus:outline-none focus:border-accent transition-all select-dark-arrow appearance-none cursor-pointer"
                      >
                        <option value="Student" className="bg-[#1A3A7A] text-white">Student Upskilling</option>
                        <option value="School Partner" className="bg-[#1A3A7A] text-white">K-12 Coding (Coding Jr)</option>
                        <option value="University Administration" className="bg-[#1A3A7A] text-white">University CoE (Coding Pro)</option>
                        <option value="Enterprise HR" className="bg-[#1A3A7A] text-white">Enterprise AI OS (Planto.ai / ItsCredible)</option>
                      </select>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full py-2.5 mt-3 text-sm font-bold shadow-lg hover:shadow-accent/40 disabled:opacity-50 select-none"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        'Request Details'
                      )}
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
