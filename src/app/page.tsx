'use client';

import { useSession } from "next-auth/react";
import { useEffect, useState } from 'react';
import { getAccessibleTabs } from '@/lib/roleAccess';
import { rolePermissions } from '@/lib/rolePermissions';
import NavBar from '@/components/navBar';

export default function DashboardPage() {
  const { data: session } = useSession();
  const [tabs, setTabs] = useState<string[]>([]);

  useEffect(() => {
    async function loadRoles() {
      if (!session?.user?.discordId) return;

      const res = await fetch(`/api/roles?userId=${session.user.discordId}`);
      const data = await res.json();
      if(!data.roles) return;

      const userRoles = data.roles
        .map((id: string) => rolePermissions[id])
        .filter(Boolean);

      const accessibleTabs = getAccessibleTabs(userRoles);
      setTabs(accessibleTabs);
    }

    loadRoles();
  }, [session]);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-slate-100 text-blue-500 dark:bg-gray-950">
      <h1 className="text-3xl mb-4">Welcome, {session?.user?.name || 'Guest'}</h1>

      {session ? (
        <>
          <div className="mt-6 text-center">
            <p>Use the tabs above to access your available dashboard tools.</p>
          </div>
        </>
      ) : (
        <p className="text-gray-500">Please sign in to access to access the dashboard.</p>
      )}
    </main>
  );
}
