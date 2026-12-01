import { Suspense } from 'react';
import { auth } from '@/auth';
import NavLinks from '@/components/NavLinks';

async function AdminNavLinks() {
    const session = await auth();
    return <NavLinks isAuthenticated={!!session?.user} />;
}

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="admin-container">
            <Suspense fallback={<div className="h-12" />}>
                <AdminNavLinks />
            </Suspense>
            {children}
        </div>
    );
}