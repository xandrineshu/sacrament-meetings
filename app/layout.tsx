import { Suspense } from 'react';
import { connection } from 'next/server';
import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';
import Header, { HeaderAuthButton } from '@/components/Header';
import Footer from '@/components/Footer';
import { auth } from '@/auth';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Sacrament Meeting Planner',
    template: '%s | Sacrament Meeting Planner',
  },
  description: 'Manage and plan ward sacrament meeting agendas and schedules efficiently.',
  openGraph: {
    title: 'Sacrament Meeting Planner',
    description: 'Manage and plan ward sacrament meeting agendas and schedules efficiently.',
  },
};

async function AuthStatusButton() {
  await connection();
  const session = await auth();
  return <HeaderAuthButton isAuthenticated={!!session?.user} />;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="bg-[#D0E7E6]/30 text-gray-900 min-h-screen flex flex-col">
        <Header
          authSlot={
            <Suspense
              fallback={
                <span className="inline-block h-9 w-28 rounded-lg bg-white/15" />
              }
            >
              <AuthStatusButton />
            </Suspense>
          }
        />
        <main className="grow max-w-5xl w-full mx-auto p-4 md:p-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}