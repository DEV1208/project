import React from 'react';
import { useLocation } from 'react-router-dom';
import { Globe, Mail } from 'lucide-react';

export default function Footer() {
  const { pathname } = useLocation();

  const routeThemes = {
    '/': {
      footerBorder: 'border-stone-900/10 dark:border-white/10',
      globe: 'text-blue-700 dark:text-blue-400',
      brandPrimary: 'text-zinc-900 dark:text-zinc-100',
      brandAccent: 'text-blue-700 dark:text-blue-400',
      mailBtn:
        'hover:border-blue-700/40 dark:hover:border-blue-400/40 hover:text-blue-700 dark:hover:text-blue-400 focus-visible:ring-blue-700'
    },
    '/video-calls': {
      footerBorder: 'border-rose-200/80 dark:border-rose-500/20',
      globe: 'text-rose-600 dark:text-rose-400',
      brandPrimary: 'text-rose-950 dark:text-rose-100',
      brandAccent: 'text-rose-600 dark:text-rose-400',
      mailBtn:
        'hover:border-rose-600/40 dark:hover:border-rose-400/40 hover:text-rose-600 dark:hover:text-rose-400 focus-visible:ring-rose-600'
    },
    '/crm': {
      footerBorder: 'border-amber-200/80 dark:border-amber-500/20',
      globe: 'text-amber-600 dark:text-amber-400',
      brandPrimary: 'text-amber-950 dark:text-amber-100',
      brandAccent: 'text-amber-600 dark:text-amber-400',
      mailBtn:
        'hover:border-amber-600/40 dark:hover:border-amber-400/40 hover:text-amber-600 dark:hover:text-amber-400 focus-visible:ring-amber-600'
    },
    '/emails': {
      footerBorder: 'border-emerald-200/80 dark:border-emerald-500/20',
      globe: 'text-emerald-700 dark:text-emerald-400',
      brandPrimary: 'text-emerald-950 dark:text-emerald-100',
      brandAccent: 'text-emerald-700 dark:text-emerald-400',
      mailBtn:
        'hover:border-emerald-700/40 dark:hover:border-emerald-400/40 hover:text-emerald-700 dark:hover:text-emerald-400 focus-visible:ring-emerald-700'
    }
  };

  const normalizedPath =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;

  const activeTheme = routeThemes[normalizedPath] || routeThemes['/'];

  return (
    <footer
      className={`mt-16 border-t ${activeTheme.footerBorder} bg-white dark:bg-[#181A1D] py-8 transition-colors duration-200 ease-out`}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:px-6 md:flex-row lg:px-8">
        <div className="flex items-center gap-2">
          <Globe
            size={18}
            className={`transition-colors duration-200 ${activeTheme.globe}`}
            aria-hidden="true"
          />
          <span
            className={`font-medium text-sm transition-colors duration-200 ${activeTheme.brandPrimary}`}
          >
            Remote
            <span
              className={`font-normal transition-colors duration-200 ${activeTheme.brandAccent}`}
            >
              Connect
            </span>
          </span>
        </div>

        <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
          © {new Date().getFullYear()} COMM-1173 Project. Designed for educational purposes.
        </p>

        <a
          href="mailto:hello@example.com"
          aria-label="Email project team"
          className={`flex h-9 w-9 items-center justify-center rounded-lg border border-stone-900/10 dark:border-white/10 bg-[#F3F2EE] dark:bg-[#202327] text-zinc-600 dark:text-zinc-400 transition-colors duration-200 ease-out focus:outline-none focus-visible:ring-2 ${activeTheme.mailBtn}`}
        >
          <Mail size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}