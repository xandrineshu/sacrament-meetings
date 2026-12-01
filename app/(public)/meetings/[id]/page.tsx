import type { Metadata } from 'next';
import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMeetingById } from '@/lib/meetings-db';
import MeetingDetail from '@/components/MeetingDetail';

<<<<<<< HEAD
type PageProps = {
    params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
=======
export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
>>>>>>> efdb1e80443d7935186961cba302abbc965641b2
    const { id } = await params;
    const numericId = Number(id);

    if (!Number.isInteger(numericId) || numericId <= 0) {
        return {
            title: 'Meeting Not Found',
<<<<<<< HEAD
            description: 'The requested sacrament meeting program could not be found.',
=======
            description: 'Requested sacrament meeting program could not be found.',
>>>>>>> efdb1e80443d7935186961cba302abbc965641b2
        };
    }

    const meeting = await getMeetingById(numericId);

    if (!meeting) {
        return {
            title: 'Meeting Not Found',
<<<<<<< HEAD
            description: 'The requested sacrament meeting program could not be found.',
=======
            description: 'Requested sacrament meeting program could not be found.',
>>>>>>> efdb1e80443d7935186961cba302abbc965641b2
        };
    }

    return {
<<<<<<< HEAD
        title: `Meeting Program (${meeting.date})`,
        description: `Sacrament meeting agenda for ${meeting.date} (${meeting.meetingType}), conducted by ${meeting.conducting || meeting.presiding}.`,
=======
        title: `Meeting Program — ${meeting.date}`,
        description: `Sacrament meeting agenda and program details for ${meeting.date} (${meeting.meetingType}).`,
        openGraph: {
            title: `Meeting Program — ${meeting.date}`,
            description: `Sacrament meeting agenda and program details for ${meeting.date} (${meeting.meetingType}).`,
            images: ['/chapel-hero.jpg'],
        },
>>>>>>> efdb1e80443d7935186961cba302abbc965641b2
    };
}

async function MeetingDetailContent({
    params,
}: PageProps) {
    const { id } = await params;
    const numericId = Number(id);

    if (!Number.isInteger(numericId) || numericId <= 0) {
        notFound();
    }

    const meeting = await getMeetingById(numericId);

    if (!meeting) {
        notFound();
    }

    return <MeetingDetail meeting={meeting} />;
}

export default function MeetingDetailPage({
    params,
}: PageProps) {
    return (
        <div className="space-y-6 max-w-3xl mx-auto py-6">
            <Suspense fallback={<p className="text-gray-600">Loading meeting program...</p>}>
                <MeetingDetailContent params={params} />
            </Suspense>
        </div>
    );
}