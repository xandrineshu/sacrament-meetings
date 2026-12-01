import type { Metadata } from 'next';
import { auth } from '@/auth';
import { getMeetings, getMeetingsTotalPages } from '@/lib/meetings-db';
import { MeetingSearch } from '@/components/MeetingSearch';
import MeetingCard from '@/components/MeetingCard';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Sacrament Meeting Schedule',
    description: 'Browse upcoming and past sacrament meeting agendas and programs.',
};

function Pagination({ totalPages, currentPage, query }: {
    totalPages: number;
    currentPage: number;
    query: string;
}) {
    if (totalPages <= 1) return null;

    const hrefForPage = (page: number) => {
        const params = new URLSearchParams();
        if (query) params.set('query', query);
        params.set('page', String(page));
        return `?${params.toString()}`;
    };

    return (
        <nav aria-label="Pagination" className="flex items-center justify-center gap-2">
            {currentPage > 1 && (
                <Link href={hrefForPage(currentPage - 1)} className="rounded border px-3 py-1">
                    Previous
                </Link>
            )}
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <Link
                    key={page}
                    href={hrefForPage(page)}
                    aria-current={page === currentPage ? 'page' : undefined}
                    className={`rounded border px-3 py-1 ${page === currentPage ? 'font-bold' : ''}`}
                >
                    {page}
                </Link>
            ))}
            {currentPage < totalPages && (
                <Link href={hrefForPage(currentPage + 1)} className="rounded border px-3 py-1">
                    Next
                </Link>
            )}
        </nav>
    );
}

export default async function MeetingsPage(props: {
    searchParams?: Promise<{ query?: string; page?: string }>;
}) {
    const [session, searchParams] = await Promise.all([
        auth(),
        props.searchParams,
    ]);
    const canManage = !!session?.user;

    const query = searchParams?.query ?? '';
    const rawPage = Number.parseInt(searchParams?.page ?? '1', 10);
    const currentPage = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

    const [meetings, totalPages] = await Promise.all([
        getMeetings(query, currentPage),
        getMeetingsTotalPages(query),
    ]);

    return (
        <div className="space-y-6">
            {/* Page Heading */}
            <h1 className="text-2xl font-bold text-[#293681] tracking-tight">
                Sacrament Meeting Schedule
            </h1>

            {/* Search Input */}
            <div className="max-w-md">
                <MeetingSearch />
            </div>

            {/* Grid of Meeting Cards or Empty State */}
            {meetings.length === 0 ? (
                <div
                    role="status"
                    aria-live="polite"
                    className="mb-16 rounded-lg border border-gray-200 bg-white p-8 text-center shadow-sm"
                >
                    <p className="text-base font-medium text-gray-800">
                        No sacrament meetings found{query ? ` for "${query}"` : ''}.
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                        Try a different search term or clear your search filter.
                    </p>
                </div>
            ) : (
                <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {meetings.map((meeting) => (
                        <MeetingCard
                            key={meeting.id}
                            meeting={meeting}
                            canManage={canManage}
                        />
                    ))}
                </div>
            )}

            {/* Pagination Controls */}
            <Pagination totalPages={totalPages} currentPage={currentPage} query={query} />
        </div>
    );
}