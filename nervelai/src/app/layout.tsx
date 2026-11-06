import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AuthProvider } from '@/context/AuthContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nervelai — Turn IoT Ideas into Reality',
  description:
    'Design, simulate, source components, and build real-world IoT projects — all in one platform. Nervelai is the ultimate IoT simulation and learning platform for students and makers.',
  keywords: ['IoT', 'Arduino', 'simulator', 'electronics', 'learning', 'projects', 'AI'],
  authors: [{ name: 'Nervelai' }],
  openGraph: {
    title: 'Nervelai — Turn IoT Ideas into Reality',
    description:
      'Design, simulate, source components, and build real-world IoT projects — all in one platform.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-white text-gray-900">
        <AuthProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
