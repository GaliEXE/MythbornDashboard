'use client';

import { useRouter } from "next/navigation";

export default function accountSettingsPage() {

    const router = useRouter();

    const sendToHome = () => {
        router.push("/");
    }

    return(
       <main className="flex flex-col items-center justify-center min-h-screen bg-slate-100 text-blue-500 dark:bg-gray-950">
            <h1 className="text-3xl mb-4">Page Under Maintanace ⚠️</h1>
            <p className ="mt-6 text-center">Try Again Later...</p>
            <button
                onClick={sendToHome}
                className="ml-2 p-1 rounded bg-blue-500 text-white"
            >
                Home
            </button>
        </main>
    )
}