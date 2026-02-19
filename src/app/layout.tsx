import type { Metadata, Viewport } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from '@/firebase';

export const viewport: Viewport = {
  themeColor: '#00f2ff',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: 'Broadcast People | Quantify Human Expertise',
    template: '%s | Broadcast People'
  },
  description: 'Quantifying human domain expertise as high-fidelity data signals for the training of specialized expert AI models. Establish your metric baseline today.',
  keywords: ['AI Training Data', 'Expertise Quantification', 'Machine Learning', 'Expert AI', 'Data Protocol', 'Digital Archaeology'],
  authors: [{ name: 'Broadcast People Matrix' }],
  metadataBase: new URL('https://broadcast-people.web.app'), // Replace with actual domain
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://broadcast-people.web.app',
    title: 'Broadcast People | The Expertise Matrix',
    description: 'Broadcast your specialized domain knowledge as high-fidelity data signals. Train expert models and capitalize on your unique human metrics.',
    siteName: 'Broadcast People',
    images: [{
      url: 'https://picsum.photos/seed/matrix/1200/630',
      width: 1200,
      height: 630,
      alt: 'Broadcast People Matrix Interface'
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Broadcast People | The Expertise Matrix',
    description: 'Quantifying human domain expertise for the next generation of expert AI models.',
    images: ['https://picsum.photos/seed/matrix/1200/630'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased flex flex-col min-h-screen bg-black')}>
        <FirebaseClientProvider>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
