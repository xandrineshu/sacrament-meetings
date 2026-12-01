import { signOut } from '@/auth';

export default function SignOutButton() {
    return (
        <form
            action={async () => {
                'use server';
                await signOut({ redirectTo: '/login' });
            }}
        >
            <button
                type="submit"
                className="rounded-md bg-white/15 px-3 py-1.5 text-sm font-medium text-white hover:bg-white/25 transition-colors cursor-pointer"
            >
                Sign Out
            </button>
        </form>
    );
}

