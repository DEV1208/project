import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Globe, Sun, Moon, Menu, X } from 'lucide-react';

export default function Navbar({ isDark, setIsDark }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/video-calls', label: 'Video Calls' },
    { path: '/crm', label: 'CRM' },
    { path: '/emails', label: 'Emails' }
  ];

  return (
    <nav
      aria-label="Main navigation"
      className="fixed top-0 w-full z-50 bg-[#FAF9F6]/90 dark:bg-[#111214]/90 backdrop-blur-md border-b border-stone-900/10 dark:border-white/10 transition-colors duration-150 ease-out"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-2.5 text-zinc-900 dark:text-zinc-50 hover:text-blue-700 dark:hover:text-blue-400 transition-colors duration-150 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-lg"
          >
            <Globe
              size={20}
              strokeWidth={2}
              className="text-blue-700 dark:text-blue-400 shrink-0"
              aria-hidden="true"
            />
            <span className="font-medium text-lg tracking-tight">
              Remote<span className="font-normal text-zinc-500 dark:text-zinc-400">Connect</span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1 mr-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                      isActive
                        ? 'bg-blue-700/10 dark:bg-blue-400/15 text-blue-700 dark:text-blue-400'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-stone-900/5 dark:hover:bg-white/5'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg border border-stone-900/10 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-stone-900/5 dark:hover:bg-white/5 transition-colors duration-150 ease-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-navigation"
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="p-2 rounded-lg border border-stone-900/10 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-stone-900/5 dark:hover:bg-white/5 transition-colors duration-150 ease-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                {isMobileMenuOpen ? (
                  <X size={20} aria-hidden="true" />
                ) : (
                  <Menu size={20} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden bg-[#FAF9F6] dark:bg-[#181A1D] border-b border-stone-900/10 dark:border-white/10"
        >
          <div className="max-w-6xl mx-auto px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 ease-out ${
                    isActive
                      ? 'bg-blue-700/10 dark:bg-blue-400/15 text-blue-700 dark:text-blue-400'
                      : 'text-zinc-600 dark:text-zinc-300 hover:bg-stone-900/5 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}