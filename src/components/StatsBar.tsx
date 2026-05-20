'use client';

import React from 'react';
import AnimatedCounter from './ui/AnimatedCounter';

const STATS_DATA = [
  { end: 10000, suffix: '+', label: 'Learners Upskilled' },
  { end: 500, suffix: '+', label: 'Partner Institutions' },
  { end: 50, suffix: '+', label: 'Courses & Curricula' },
  { end: 98, suffix: '%', label: 'Learner Satisfaction' },
];

export default function StatsBar() {
  return (
    <section id="stats" className="bg-white border-b border-gray-100 py-10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4">
          {STATS_DATA.map((stat, index) => (
            <div
              key={index}
              className={`flex flex-col items-center text-center relative ${
                index !== STATS_DATA.length - 1
                  ? 'lg:after:content-[""] lg:after:absolute lg:after:right-0 lg:after:top-1/4 lg:after:h-1/2 lg:after:w-[1px] lg:after:bg-accent-warm/30'
                  : ''
              }`}
            >
              <div className="text-4xl sm:text-5xl font-display font-bold tracking-tight mb-2">
                <AnimatedCounter end={stat.end} suffix={stat.suffix} />
              </div>
              <span className="text-xs sm:text-sm text-text-muted font-sans font-medium uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
