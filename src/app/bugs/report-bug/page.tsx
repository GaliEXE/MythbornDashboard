'use client';

import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useState } from 'react';

export default function ReportBugPage() {

    const { data: session } = useSession();
    const router = useRouter();
    const [form, setForm] = useState({
        title: '',
        description: '',
        stepsToRecreate: '',
        attachments: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const res = await fetch('/api/bugs/report', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        });

        setIsSubmitting(false);
        if(res.ok){
            router.push('/bugs');
        } else {
            alert('Error Submitting Bug Report!');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen dark:bg-gray-950 bg-white text-blue-500 p-6">
            <h1 className="text-3xl font-bold mb-6 text-blue-500"> Report A Bug</h1>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 w-full max-w-lg bg-gray-100 dark:bg-gray-900 p-6 rounded-2xl shadow-lg"
                >
                    <input
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="Bug Title"
                        required
                        className="p-2 rounded border border-gray-300 dark:bg-gray-800"
                    />

                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Describe the bug..."
                        required
                        className="p-2 h-32 rounded border border-gray-300 dark:bg-gray-800"
                    />

                    <textarea
                        name="stepsToRecreate"
                        value={form.stepsToRecreate}
                        onChange={handleChange}
                        placeholder="Steps to recreate the bug..."
                        className="p-2 h-24 rounded border border-gray-300 dark:bg-gray-800"
                    />

                    <input
                        name="attachments"
                        value={form.attachments}
                        onChange={handleChange}
                        placeholder="Attachment URL"
                        className="p-2 rounded border border-gray-300 dark:bg-gray-800"
                    />

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg=blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit Bug'}
                    </button>
                </form>
        </div>
    );
}