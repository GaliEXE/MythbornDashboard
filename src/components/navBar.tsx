'use client';

import Link from 'next/link';

interface SecondaryNavProps {
  tabs: string[];
}

export default function SecondaryNav({ tabs }: SecondaryNavProps) {
  if (!tabs.length) return null;

  return (
    <nav className="flex flex-wrap justify-center gap-4 bg-blue-200 dark:bg-gray-800 text-gray-900 dark:text-white p-3 rounded-lg shadow-md w-full max-w-3xl">
      {tabs.map((tab) => (
        <Link
          key={tab}
          href={`/${tab.toLowerCase().replace(/ /g, '-')}`}
          className="px-3 py-1 bg-blue-500 dark:bg-gray-700 hover:bg-blue-600 dark:hover:bg-gray-600 text-white rounded transition-colors"
        >
          {tab}
        </Link>
      ))}
    </nav>
  );
}