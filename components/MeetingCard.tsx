'use client';

import { useState } from 'react';
import Link from 'next/link';
import { deleteMeeting } from '@/lib/actions';
import type { SacramentMeeting } from '@/lib/types';

export default function MeetingCard({
    meeting,
    canManage = false,
}: {
    meeting: SacramentMeeting;
    canManage?: boolean;
}) {
    const [showConfirm, setShowConfirm] = useState(false);
    const handleDelete = deleteMeeting.bind(null, meeting.id);

    return (
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-start mb-3">
                    <span className="text-sm font-semibold uppercase tracking-wider px-2.5 py-0.5 bg-blue-100 text-blue-800 rounded">
                        {meeting.meetingType}
                    </span>
                    <span className="text-sm text-gray-500 font-medium">{meeting.date}</span>
                </div>
                <p className="text-gray-700 mb-1">
                    <strong>Presiding:</strong> {meeting.presiding}
                </p>
                <p className="text-gray-700 mb-4">
                    <strong>Conducting:</strong> {meeting.conducting}
                </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
                <Link
                    href={`/meetings/${meeting.id}`}
                    className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-3 rounded transition-colors"
                >
                    View Program
                </Link>
                {canManage && (
                    <>
                        <Link
                            href={`/meetings/${meeting.id}/edit`}
                            className="text-center border border-gray-300 hover:bg-gray-50 text-gray-800 font-medium py-2 px-3 rounded transition-colors"
                        >
                            Edit
                        </Link>
                        <button
                            type="button"
                            onClick={() => setShowConfirm(true)}
                            aria-label={`Delete meeting on ${meeting.date}`}
                            className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-3 rounded transition-colors"
                        >
                            Delete
                        </button>
                    </>
                )}
            </div>

            {showConfirm && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby={`delete-dialog-title-${meeting.id}`}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                >
                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                        <h3
                            id={`delete-dialog-title-${meeting.id}`}
                            className="text-lg font-bold text-gray-900"
                        >
                            Sacrament Meeting Planner
                        </h3>
                        <p className="mt-2 text-sm text-gray-600">
                            Are you sure you want to delete the sacrament meeting on{' '}
                            <span className="font-semibold text-gray-900">{meeting.date}</span>?
                            This action cannot be undone.
                        </p>
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setShowConfirm(false)}
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <form action={handleDelete}>
                                <button
                                    type="submit"
                                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                                >
                                    Delete Meeting
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}