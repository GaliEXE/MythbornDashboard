'use client';

import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Pencil, Save, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { data: session } = useSession();
  const router = useRouter();

  const [status, setStatus] = useState('');
  const [about, setAbout] = useState('');
  const [roles, setRoles] = useState<string[]>([]);
  const [isEditingStatus, setIsEditingStatus] = useState(false);
  const [isEditingAbout, setIsEditingAbout] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const roleColors: Record<string, string> = {
    Owner: '#a10303',
    Dev: '#146cc3',
    Admin: '#d41b1b',
    Mod: '#f1c40f',
    Tester: '#71368a',
  };

  // Define your hierarchy
const roleHierarchy = ["Owner", "Dev", "Admin", "Mod", "Tester"];

// Sort roles according to hierarchy
const sortedRoles = roles.sort(
  (a, b) => roleHierarchy.indexOf(a) - roleHierarchy.indexOf(b)
);

  // Fetch user profile from API
  useEffect(() => {
    if (!session) return;
    const fetchProfile = async () => {
      const res = await fetch('/api/profile');
      const data = await res.json();
      if (data) {
        setStatus(data.status || '');
        setAbout(data.description || '');
        setRoles(data.userRoles ? data.userRoles.split(',').map((r: string) => r.trim()) : []);
        console.log('Loading Roles:', data.userRoles, data.userRoles?.split(','));
      }
      setIsLoading(false);
    };
    fetchProfile();
  }, [session]);

  const handleSave = async () => {
    await fetch('/api/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, description: about }),
    });
    setIsEditingStatus(false);
    setIsEditingAbout(false);
    alert('Profile changes saved!');
  };

  if (isLoading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-10 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 w-full max-w-lg space-y-6 border border-gray-200 dark:border-gray-700">
        {/* Profile Picture */}
        <div className="flex flex-col items-center space-y-3">
          {session?.user?.image && (
            <Image
              src={session.user.image}
              alt="Profile Picture"
              width={100}
              height={100}
              className="rounded-full border-4 border-blue-500 shadow"
            />
          )}
          <h2 className="text-2xl font-semibold">{session?.user?.name || 'Unknown User'}</h2>
        </div>

        {/* Status */}
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Status</h3>
            <button onClick={() => setIsEditingStatus(!isEditingStatus)} className="text-blue-500 hover:text-blue-400">
              <Pencil size={18} />
            </button>
          </div>
          {isEditingStatus ? (
            <input
              type="text"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="mt-2 w-full px-3 py-2 border rounded-md bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ) : (
            <p className="mt-2 text-gray-700 dark:text-gray-300">{status || 'No status set.'}</p>
          )}
        </div>

{/* Roles */}
<div>
  <h3 className="text-lg font-semibold mb-2">Roles</h3>
  {roles.length > 0 ? (
    <div className="flex flex-wrap gap-2">
      {roles.map((role, idx) => {
        const color = roleColors[role] || '#888';
        return (
          <span
            key={idx}
            className="relative inline-flex items-center gap-2 px-3 py-1 rounded-md dark:bg-gray-900 border dark:border-gray-800 border-gray-200 shadow-sm transition-transform hover:scale-105"
            style={{
              boxShadow: `0 0 10px ${color}80`, // 80 = transparency for subtle glow
            }}
          >
            {/* Colored dot */}
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: color }}
            />
            {/* Role name with color */}
            <span
              className="font-semibold"
              style={{
                color,
                textShadow: `0 0 6px ${color}aa`,
              }}
            >
              {role}
            </span>
          </span>
        );
      })}
    </div>
  ) : (
    <p className="text-gray-500 dark:text-gray-400 italic">
      You have no roles to display.
    </p>
  )}
</div>


        {/* About */}
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Tell us about yourself</h3>
            <button onClick={() => setIsEditingAbout(!isEditingAbout)} className="text-blue-500 hover:text-blue-400">
              <Pencil size={18} />
            </button>
          </div>
          {isEditingAbout ? (
            <textarea
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              className="mt-2 w-full px-3 py-2 border rounded-md bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
            />
          ) : (
            <p className="mt-2 text-gray-700 dark:text-gray-300 whitespace-pre-line">{about || 'No bio yet.'}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-end space-x-4 mt-6">
          <button onClick={handleSave} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
            <Save size={18} className="mr-1" /> Save
          </button>
          <button onClick={() => router.push('/')} className="flex items-center px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors">
            <X size={18} className="mr-1" /> Exit
          </button>
        </div>
      </div>
    </div>
  );
}
