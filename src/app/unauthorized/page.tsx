'use client';

import { useRouter } from 'next/navigation';

export default function UnauthorizedPage() {
    const router = useRouter();

    return(
        <div className="flex flex-col items-center justify-center min-h-screen dark:bg-gray-950 bg-white text-blue-500 ">
            <h1 className="text-3xl font-bold mb-4">🚫 Access Denied</h1>
            <p className="mb-4">You don't have permission to view this page.</p>
            <button
                onClick = {() => router.push('/')}
                className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-red-700 transition-colors"
            >
                Return To Home
            </button>
        </div>
    );
}