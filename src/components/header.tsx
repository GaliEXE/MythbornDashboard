'use client';

import { useSession, signIn, signOut } from 'next-auth/react';
import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';
import { Moon, Sun, ChevronDown } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  const { data: session } = useSession();
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="w-full bg-slate-300 dark:bg-gray-800 dark:text-white text-gray-900 flex justify-between items-center px-6 py-3 shadow-md sticky top-0 z-50 transition-colors">
      {/* Left: Logo */}
      <div className="flex items-center space-x-3">
        <Image 
          src="/images/DevDashboardLogo.png" 
          alt="Mythborn Logo" 
          width={32} 
          height={32} 
          className="rounded"
        />
        <span className="font-semibold text-lg hover:underline hover:cursor-pointer hover:text-blue-500">
          <Link href="/">Mythborn Dev Dashboard</Link>
        </span>
      </div>

      {/* Right: Theme + Auth */}
      <div className="flex items-center space-x-3 relative">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? (
            <Sun size={18} className="text-yellow-200" />
          ) : (
            <Moon size={18} className="text-gray-700" />
          )}
        </button>

        {/* Auth Section */}
        {session ? (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={toggleDropdown}
              className="flex items-center space-x-2 text-sm font-medium hover:text-blue-400"
            >
              {session.user?.image && (
                <Image
                  src={session.user.image}
                  alt="Profile picture"
                  width={28}
                  height={28}
                  className="rounded-full border border-gray-400 dark:border-gray-600"
                />
              )}
              <span>{session.user?.name}</span>
              <ChevronDown size={16} />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md shadow-lg overflow-hidden">
                <Link
                  href="/profile"
                  className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-white"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Profile
                </Link>
                <Link
                  href="/settings"
                  className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-white"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Account Settings
                </Link>
                <hr className="border-gray-200 dark:border-gray-600" />
                <button
                  onClick={() => signOut()}
                  className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-red-400"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => signIn('discord')}
            className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
}
