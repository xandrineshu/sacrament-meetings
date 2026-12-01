'use client';

import Link from 'next/link';
<<<<<<< HEAD
=======
import { usePathname } from 'next/navigation';
>>>>>>> efdb1e80443d7935186961cba302abbc965641b2
import { useSyncExternalStore } from 'react';
import { signOutAction } from '@/lib/actions';

const emptySubscribe = () => () => { };

function formatCurrentDate(): string {
    return new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

function getServerSnapshot(): string {
    return '';
}

<<<<<<< HEAD
export function HeaderAuthButton({
    isAuthenticated,
}: {
    isAuthenticated: boolean;
}) {
    if (isAuthenticated) {
        return (
            <form action={signOutAction}>
                <button
                    type="submit"
                    className="rounded-lg bg-white/15 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-white/25"
                >
                    Sign Out
                </button>
            </form>
        );
    }

    return (
        <Link
            href="/login"
            className="rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
        >
            Login
        </Link>
    );
}

export default function Header({
    authSlot,
}: {
    authSlot?: React.ReactNode;
}) {
=======
export default function Header({
    userEmail,
    authControl,
}: {
    userEmail?: string | null;
    authControl?: React.ReactNode;
}) {
    const pathname = usePathname();
>>>>>>> efdb1e80443d7935186961cba302abbc965641b2
    const currentDate = useSyncExternalStore(
        emptySubscribe,
        formatCurrentDate,
        getServerSnapshot
    );

    return (
        <header className="bg-blue-700 text-white">
<<<<<<< HEAD
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
=======
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
>>>>>>> efdb1e80443d7935186961cba302abbc965641b2
                <div>
                    <Link href="/" className="hover:opacity-90">
                        <h1 className="text-2xl font-bold">Sacrament Meeting Planner</h1>
                    </Link>
                    <p className="text-sm text-white">Muzon Ward Agenda Management</p>
                </div>

                <div className="flex items-center gap-4">
                    {currentDate && (
                        <span className="hidden text-sm font-medium text-white sm:inline">
                            {currentDate}
                        </span>
                    )}
                    {authSlot}
                </div>
<<<<<<< HEAD
=======

                <div className="flex items-center gap-4">
                    {currentDate && (
                        <span className="hidden sm:inline text-sm font-medium text-white">
                            {currentDate}
                        </span>
                    )}

                    {userEmail ? (
                        <div className="flex items-center gap-3">
                            <span className="text-xs sm:text-sm text-blue-100">
                                {userEmail}
                            </span>
                            {authControl}
                        </div>
                    ) : (
                        pathname !== '/login' && (
                            <Link
                                href="/login"
                                className="inline-flex items-center rounded-md bg-white px-3.5 py-1.5 text-sm font-semibold text-blue-800 shadow-sm hover:bg-blue-50 transition-colors"
                            >
                                Log In
                            </Link>
                        )
                    )}
                </div>
>>>>>>> efdb1e80443d7935186961cba302abbc965641b2
            </div>
        </header>
    );
}