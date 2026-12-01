<<<<<<< HEAD
import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md py-12">
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Bishopric Sign In
        </h1>
        <p className="text-sm text-gray-600 mb-6">
          Sign in to create or edit sacrament meetings.
        </p>
        <LoginForm />
      </div>
    </div>
  );
=======
// app/login/page.tsx
import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
    return (
        <div className="mx-auto max-w-md py-12">
            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    Bishopric Sign In
                </h1>
                <p className="text-sm text-gray-600 mb-6">
                    Sign in to create or edit sacrament meetings.
                </p>
                <LoginForm />
            </div>
        </div>
    );
>>>>>>> efdb1e80443d7935186961cba302abbc965641b2
}