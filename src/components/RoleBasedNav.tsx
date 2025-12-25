'use client';

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import SecondaryNav from "./navBar";
import { getAccessibleTabs } from "@/lib/rolePermissions";

export default function RoleBasedNav() {
  const { data: session } = useSession();
  const [tabs, setTabs] = useState<string[]>([]);

  useEffect(() => {
    if (!session?.user?.roles || !Array.isArray(session.user.roles)) return;

    const allowedTabs = getAccessibleTabs(session.user.roles);
    setTabs(allowedTabs);
  }, [session?.user?.roles]);

  if (!session) return null;
  if (!tabs.length) return null;

  return (
    <nav className="flex flex-wrap justify-center bg-blue-200 dark:bg-gray-700 text-gray-900 dark:text-white p-3 shadow-md w-full">
      <SecondaryNav tabs={tabs} />
    </nav>
  );
}
