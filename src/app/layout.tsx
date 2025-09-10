import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AppProvider } from '@/context/app-provider';
import { LanguageProvider } from '@/context/language-provider';

export const metadata: Metadata = {
  title: 'Shiksha Pulse',
  description: 'Student performance tracker optimized for 3-7 day testing period.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <LanguageProvider>
          <AppProvider>
            {children}
            <Toaster />
          </AppProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
