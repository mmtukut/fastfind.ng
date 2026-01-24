import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter' 
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-space-grotesk',
});


export const metadata: Metadata = {
  title: 'GombePlannerAssist - Building Detection & Classification for Urban Planning',
  description: 'Satellite-based automated building detection and classification system for urban planning in Gombe State using machine learning.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      {/* Light theme by default */}
      <body className={cn(inter.variable, spaceGrotesk.variable, 'bg-background text-foreground')}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
