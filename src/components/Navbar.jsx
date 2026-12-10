import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Globe, Sun, Moon, Menu, X } from 'lucide-react';

export default function Navbar({ isDark, setIsDark }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const routeThemes = {
    '/': {
      logoBox:
        'bg-blue-50/70 dark:bg-blue-500/10 border-blue-200/80 dark:border-blue-400/25 group-hover:border-blue-700 dark:group-hover:border-blue-400 text-blue-700 dark:text-blue-400',
      brandPrimary: 'text-zinc-950 dark:text-zinc-50',
      logoAccent: 'text-blue-700 dark:text-blue-400',
      ring: 'focus-visible:ring-blue-700',
      navBorder: 'border-zinc-300 dark:border-zinc-800'
    },
    '/video-calls': {
      logoBox:
        'bg-blue-50/70 dark:bg-blue-500/10 border-blue-200/80 dark:border-blue-400/25 group-hover:border-blue-700 dark:group-hover:border-blue-400 text-blue-700 dark:text-blue-400',
      brandPrimary: 'text-blue-950 dark:text-blue-100',
      logoAccent: 'text-blue-700 dark:text-blue-400',
      ring: 'focus-visible:ring-blue-700',
      navBorder: 'border-zinc-300 dark:border-zinc-800'
    },
    '/crm': {
      logoBox:
        'bg-amber-50/80 dark:bg-amber-500/10 border-amber-200/80 dark:border-amber-400/25 group-hover:border-amber-600 dark:group-hover:border-amber-400 text-amber-600 dark:text-amber-400',
      brandPrimary: 'text-amber-950 dark:text-amber-100',
      logoAccent: 'text-amber-600 dark:text-amber-400',
      ring: 'focus-visible:ring-amber-600',
      navBorder: 'border-amber-200/80 dark:border-amber-500/20'
    },
    '/emails': {
      logoBox:
        'bg-emerald-50/80 dark:bg-emerald-500/10 border-emerald-200/80 dark:border-emerald-400/25 group-hover:border-emerald-700 dark:group-hover:border-emerald-400 text-emerald-700 dark:text-emerald-400',
      brandPrimary: 'text-emerald-950 dark:text-emerald-100',
      logoAccent: 'text-emerald-700 dark:text-emerald-400',
      ring: 'focus-visible:ring-emerald-700',
      navBorder: 'border-emerald-200/80 dark:border-emerald-500/20'
    }
  };

  const navLinks = [
    {
      path: '/',
      label: 'Home',
      underline: 'bg-blue-700 dark:bg-blue-400',
      mobileActive:
        'bg-zinc-100 dark:bg-zinc-800 text-blue-700 dark:text-blue-400 border-l-2 border-blue-700 dark:border-blue-400',
      ring: 'focus-visible:ring-blue-700'
    },
    {
      path: '/video-calls',
      label: 'Video Calls',
      underline: 'bg-blue-700 dark:bg-blue-400',
      mobileActive:
        'bg-zinc-100 dark:bg-zinc-800 text-blue-700 dark:text-blue-400 border-l-2 border-blue-700 dark:border-blue-400',
      ring: 'focus-visible:ring-blue-700'
    },
    {
      path: '/crm',
      label: 'CRM',
      underline: 'bg-amber-600 dark:bg-amber-400',
      mobileActive:
        'bg-amber-50/70 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-l-2 border-amber-600 dark:border-amber-400',
      ring: 'focus-visible:ring-amber-600'
    },
    {
      path: '/emails',
      label: 'Emails',
      underline: 'bg-emerald-700 dark:bg-emerald-400',
      mobileActive:
        'bg-emerald-50/70 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-l-2 border-emerald-700 dark:border-emerald-400',
      ring: 'focus-visible:ring-emerald-700'
    }
  ];

  // Normalize trailing slash (except '/') so '/crm/' still matches '/crm'
  const normalizedPath =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;

  const activeTheme = routeThemes[normalizedPath] || routeThemes['/'];

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed top-0 w-full z-50 bg-white/95 dark:bg-[#0E1013]/90 backdrop-blur-md border-b ${activeTheme.navBorder} shadow-[0_1px_3px_rgba(9,9,11,0.05)] dark:shadow-none transition-colors duration-200 ease-out`}
    >
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex justify-between h-16 items-center">
          {/* Brand Logo & Name with Dynamic Route Theme */}
          <Link
            to="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`group flex items-center gap-2.5 active:scale-[0.98] transition-all duration-200 ease-out focus:outline-none focus-visible:ring-2 ${activeTheme.ring} rounded-lg`}
          >
            <div
              className={`w-8 h-8 rounded-lg border ${activeTheme.logoBox} flex items-center justify-center transition-colors duration-200 ease-out`}
            >
              <Globe
                size={17}
                strokeWidth={2}
                className="transition-transform duration-300 ease-out group-hover:rotate-45"
                aria-hidden="true"
              />
            </div>
            <span
              className={`font-medium text-lg tracking-tight transition-colors duration-200 ${activeTheme.brandPrimary}`}
            >
              Remote
              <span
                className={`font-normal transition-colors duration-200 ${activeTheme.logoAccent}`}
              >
                Connect
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            {/* Desktop Navigation with Module-Matched Underline Indicators */}
            <div className="hidden md:flex items-center gap-1 mr-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `group relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ease-out focus:outline-none focus-visible:ring-2 ${link.ring} ${
                      isActive
                        ? 'text-zinc-950 dark:text-white bg-zinc-100/90 dark:bg-zinc-800/70'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100/60 dark:hover:bg-zinc-800/40'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full ${link.underline} transition-transform duration-200 ease-out origin-left ${
                          isActive
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100 opacity-50'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Animated Theme Toggle Button */}
            <button
              type="button"
              onClick={() => setIsDark(!isDark)}
              className={`relative w-9 h-9 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-[#16191E] hover:bg-zinc-100 hover:border-zinc-400 dark:hover:bg-zinc-800 dark:hover:border-zinc-700 active:scale-95 text-zinc-700 dark:text-zinc-300 transition-all duration-200 ease-out flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 ${activeTheme.ring} overflow-hidden`}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <Sun
                size={17}
                aria-hidden="true"
                className={`absolute transition-all duration-300 ease-out ${
                  isDark
                    ? 'opacity-100 rotate-0 scale-100'
                    : 'opacity-0 -rotate-90 scale-50'
                }`}
              />
              <Moon
                size={17}
                aria-hidden="true"
                className={`absolute transition-all duration-300 ease-out ${
                  !isDark
                    ? 'opacity-100 rotate-0 scale-100'
                    : 'opacity-0 rotate-90 scale-50'
                }`}
              />
            </button>

            {/* Mobile Menu Button with Icon Transition */}
            <div className="md:hidden flex items-center">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-navigation"
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className={`relative w-9 h-9 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-[#16191E] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 active:scale-95 transition-all duration-200 ease-out flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 ${activeTheme.ring}`}
              >
                <X
                  size={19}
                  aria-hidden="true"
                  className={`absolute transition-all duration-200 ease-out ${
                    isMobileMenuOpen
                      ? 'opacity-100 rotate-0 scale-100'
                      : 'opacity-0 -rotate-90 scale-75'
                  }`}
                />
                <Menu
                  size={19}
                  aria-hidden="true"
                  className={`absolute transition-all duration-200 ease-out ${
                    !isMobileMenuOpen
                      ? 'opacity-100 rotate-0 scale-100'
                      : 'opacity-0 rotate-90 scale-75'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Animated Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMobileMenuOpen}
        className={`md:hidden overflow-hidden transition-all duration-250 ease-out bg-white dark:bg-[#16191E] border-b border-zinc-300 dark:border-zinc-800 ${
          isMobileMenuOpen
            ? 'max-h-64 opacity-100 translate-y-0 shadow-md dark:shadow-none'
            : 'max-h-0 opacity-0 -translate-y-1 pointer-events-none border-b-0'
        }`}
      >
        <div className="w-full px-5 sm:px-8 py-3 space-y-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              tabIndex={isMobileMenuOpen ? 0 : -1}
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ease-out ${
                  isActive
                    ? link.mobileActive
                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100/70 dark:hover:bg-zinc-800/60 hover:translate-x-1 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}