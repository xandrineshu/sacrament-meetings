// app/layout.tsx
import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { auth } from '@/auth';
import SignOutButton from '@/components/SignOutButton';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Sacrament Meeting Planner',
    template: '%s | Sacrament Meeting Planner',
  },
  description: 'Manage and plan sacrament meetings efficiently.',
  openGraph: {
    title: 'Sacrament Meeting Planner',
    description: 'Manage and plan sacrament meetings efficiently.',
    images: ['/chapel-hero.jpg'],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <html lang="en" className={inter.className}>
      <body className="bg-[#D0E7E6]/30 text-gray-900 min-h-screen flex flex-col">
        <Header
          userEmail={session?.user?.email ?? null}
          authControl={session?.user ? <SignOutButton /> : null}
        />
        <main className="grow max-w-5xl w-full mx-auto p-4 md:p-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}