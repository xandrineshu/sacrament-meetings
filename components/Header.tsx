'use client';

import Link from 'next/link';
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
    const currentDate = useSyncExternalStore(
        emptySubscribe,
        formatCurrentDate,
        getServerSnapshot
    );

    return (
        <header className="bg-blue-700 text-white">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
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
            </div>
        </header>
    );
}