import React from 'react';

interface GradientTextProps {
  children: React.ReactNode;
  shimmer?: boolean;
  className?: string;
}

export default function GradientText({
  children,
  shimmer = false,
  className = '',
}: GradientTextProps) {
  return (
    <span
      className={`gradient-text inline-block ${
        shimmer ? 'animate-shimmer bg-[length:200%_auto]' : ''
      } ${className}`}
      style={{
        backgroundImage: shimmer
          ? 'linear-gradient(90deg, #00C6FF 0%, #7B5CFA 50%, #00C6FF 100%)'
          : 'var(--gradient-accent)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}
    >
      {children}
    </span>
  );
}
