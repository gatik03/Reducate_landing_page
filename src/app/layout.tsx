import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Reducate.ai | AI-Powered 360° Learning Ecosystem',
  description: 'AI-powered education platform with virtual labs, blockchain certifications, AI interviewer, and intelligent learning paths. For schools, universities & enterprises.',
  keywords: ['AI education platform', 'coding for schools', 'blockchain certificates', 'NSDC certified', 'Reducate.ai', 'Coding Jr', 'Planto.ai', 'ItsCredible'],
  openGraph: {
    title: 'Reducate.ai — The Future of Learning is AI-Powered',
    description: '360° AI education ecosystem. 10,000+ learners. Forbes 200. ET Times 40 Under 40.',
    type: 'website',
    url: 'https://reducate.ai',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-primary">
        {children}
      </body>
    </html>
  );
}
