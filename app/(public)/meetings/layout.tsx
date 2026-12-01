import { Suspense } from 'react';
import { auth } from '@/auth';
import NavLinks from '@/components/NavLinks';

async function AuthenticatedNavLinks() {
    const session = await auth();
    return <NavLinks isAuthenticated={!!session?.user} />;
}

export default function MeetingsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="max-w-5xl mx-auto">
            <Suspense
                fallback={
                    <div className="text-sm text-gray-500 mb-6">
                        Loading navigation...
                    </div>
                }
            >
                <AuthenticatedNavLinks />
            </Suspense>
            <div className="mt-4">{children}</div>
        </div>
    );
}