'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';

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

export default function Header({
    userEmail,
    authControl,
}: {
    userEmail?: string | null;
    authControl?: React.ReactNode;
}) {
    const pathname = usePathname();
    const currentDate = useSyncExternalStore(
        emptySubscribe,
        formatCurrentDate,
        getServerSnapshot
    );

    return (
        <header className="bg-blue-700 text-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
                <div>
                    <h1 className="text-2xl font-bold">Sacrament Meeting Planner</h1>
                    <p className="text-sm text-white">First Ward Agenda Management</p>
                </div>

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
            </div>
        </header>
    );
}