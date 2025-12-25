'use client';

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface BugReport {
    id: number;
    title: string;
    description: string;
    reporter: string;
    status: "Open" | "In Progress" | "Resolved";
    createdAt?: string;
    updatedAt?: string;
}

export default function BugsPage() {
    const { data: session } = useSession();
    const router = useRouter();
    const [bugs, setBugs] = useState<BugReport[]>([]);
    const [selectedBug, setSelectedBug] = useState<BugReport | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [newBug, setNewBug] = useState({ title: "", description: "" });
    const [loading, setLoading] = useState(true);

    // ✅ Fetch all bugs on mount
    useEffect(() => {
        const fetchBugs = async () => {
            try {
                const res = await fetch("/api/bugs");
                const data = await res.json();
                setBugs(data);
            } catch (err) {
                console.error("Failed to load bugs", err);
            } finally {
                setLoading(false);
            }
        };

        fetchBugs();
    }, []);

    const filteredBugs = bugs.filter(
        (bug) =>
            bug.title?.toLowerCase().includes(searchTerm.toLowerCase()) // safe check
    );

    const handleAddBug = () => {
        const role = session?.user?.roles || "tester";
        if (Array.isArray(role) && (role.includes("Dev") || role.includes("Owner"))) {

            setShowForm(true);
        } else {
            router.push("/bugs/report-bug");
        }
    }


    // ✅ Submit new bug
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newBug.title.trim() || !newBug.description.trim()) return;

        const report = {
            title: newBug.title,
            description: newBug.description,
            reporter: session?.user?.name || "User",
        };


        try {
            const res = await fetch("/api/bugs", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(report),
            });
            const saved = await res.json();
            setBugs([saved, ...bugs]);
            setNewBug({ title: "", description: "" });
            setShowForm(false);
        } catch (err) {
            console.error("Error creating bug:", err);
        }
    };

    // ✅ Change status
    const handleStatusChange = async (id: number, newStatus: BugReport["status"]) => {
        try {
            const res = await fetch("/api/bugs", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, status: newStatus }),
            });
            const updated = await res.json();
            setBugs((prev) => prev.map((b) => (b.id === id ? updated : b)));

            setSelectedBug((prev) => (prev && prev.id === id ? updated : prev));
        } catch (err) {
            console.error("Error updating status:", err);
        }
    };

    if (loading)
        return <div className="text-center py-10 text-gray-500">Loading bugs...</div>;

    return (
        <div className="flex h-screen bg-slate-100 dark:bg-gray-950 text-black dark:text-blue-500 transition-colors duration-300">
            {/* Left column */}
            <div className="w-1/4 border-r border-gray-300 p-4 flex flex-col">
                {/* Search + Add */}
                <div className="flex items-center mb-4">
                    <input
                        type="text"
                        placeholder="Search bugs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="grow border rounded px-2 py-1"
                    />
                    <button
                        onClick={handleAddBug}
                        className="ml-2 p-1 rounded bg-blue-500 text-white"
                    >
                        +
                    </button>
                </div>

                {/* Inline bug form for dev/owner */}
                {showForm && (
                    <form onSubmit={handleSubmit} className="mb-4">
                        <input
                            type="text"
                            placeholder="Title"
                            value={newBug.title}
                            onChange={(e) => setNewBug({ ...newBug, title: e.target.value })}
                            className="border p-1 rounded mb-2 w-full"
                        />
                        <textarea
                            placeholder="Description"
                            value={newBug.description}
                            onChange={(e) =>
                                setNewBug({ ...newBug, description: e.target.value })
                            }
                            className="border p-1 rounded mb-2 w-full"
                        />
                        <button
                            type="submit"
                            className="bg-green-500 text-white px-4 py-1 rounded"
                        >
                            Create Bug
                        </button>
                    </form>
                )}

                {/* Bug list */}
                <div className="overflow-y-auto flex-1">
                    {filteredBugs.length === 0 ? (
                        <p className="text-gray-600 dark:text-blue-400 text-center">
                            No bugs found.
                        </p>
                    ) : (
                        filteredBugs.map((bug) => (
                            <div
                                key={bug.id}
                                onClick={() => setSelectedBug(bug)}
                                className={`p-2 mb-2 border rounded cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-800 ${selectedBug?.id === bug.id ? "bg-gray-300 dark:bg-gray-700" : ""
                                    }`}
                            >
                                <div className="flex justify-between items-center">
                                    <span>{bug.title}</span>
                                    <span
                                        className={`h-3 w-3 rounded-full ${bug.status === "Open"
                                            ? "bg-red-500"
                                            : bug.status === "In Progress"
                                                ? "bg-yellow-400"
                                                : "bg-green-500"
                                            }`}
                                    />
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Right column */}
            <div className="w-3/4 p-6">
                {selectedBug ? (
                    <div className = "relative">
                        <h1 className="text-2xl font-bold">{selectedBug.title}</h1>

                        <button
                            onClick={() => setSelectedBug(null)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors text-xl"
                            title="Close"
                        >
                            X
                        </button>

                        <div className="flex items-center mt-2 mb-4">
                            <span
                                className={`h-3 w-3 rounded-full mr-2 ${selectedBug.status === "Open"
                                    ? "bg-red-500"
                                    : selectedBug.status === "In Progress"
                                        ? "bg-yellow-400"
                                        : "bg-green-500"
                                    }`}
                            />
                            <span className="capitalize">{selectedBug.status}</span>
                        </div>
                        <p className="mb-2">
                            <strong>Description:</strong> {selectedBug.description}
                        </p>
                        <p className="mb-2">
                            <strong>Reporter:</strong> {selectedBug.reporter}
                        </p>
                        <p className="mb-2">
                            <strong>Created At:</strong>{" "}
                            {new Date(selectedBug.createdAt || "").toLocaleString()}
                        </p>
                        <p>
                            <strong>Updated At:</strong>{" "}
                            {new Date(selectedBug.updatedAt || "").toLocaleString()}
                        </p>

                        {(session?.user?.roles?.includes("Dev") ||
                            session?.user?.roles?.includes("Owner")) && (
                                <div className="mt-6 flex items-center justify-between">
                                    {/* Status Buttons */}
                                    <div className="flex gap-2">
                                        {["Open", "In Progress", "Resolved"].map((status) => (
                                            <button
                                                key={status}
                                                onClick={() =>
                                                    handleStatusChange(selectedBug.id, status as BugReport["status"])
                                                }
                                                className={`px-3 py-1 rounded text-sm transition-colors duration-300 ${selectedBug.status === status
                                                    ? "bg-blue-600 text-white dark:bg-blue-700"
                                                    : "bg-gray-300 dark:bg-gray-700 text-black dark:text-blue-400 hover:bg-gray-400 dark:hover:bg-gray-600"
                                                    }`}
                                            >
                                                {status}
                                            </button>
                                        ))}
                                    </div>

                                    {/* 🗑 Trash Button */}
                                    <button
                                        onClick={async () => {
                                            if (
                                                confirm(
                                                    `Are you sure you want to delete "${selectedBug.title}"?`
                                                )
                                            ) {
                                                try {
                                                    await fetch(`/api/bugs?id=${selectedBug.id}`, {
                                                        method: "DELETE",
                                                    });
                                                    setBugs((prev) =>
                                                        prev.filter((b) => b.id !== selectedBug.id)
                                                    );
                                                    setSelectedBug(null);
                                                } catch (err) {
                                                    console.error("Error deleting bug:", err);
                                                }
                                            }
                                        }}
                                        className="text-red-500 hover:text-red-700 text-lg"
                                        title="Delete Bug"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            )}
                    </div>
                ) : (
                    <div className="text-gray-400 text-center mt-20">
                        Select a bug to view details
                    </div>
                )}
            </div>
        </div>
    );
}
