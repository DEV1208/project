import React from 'react';
import { Globe, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-900/10 dark:border-white/10 bg-white dark:bg-[#181A1D] py-8 transition-colors duration-150 ease-out">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:px-6 md:flex-row lg:px-8">
        <div className="flex items-center gap-2">
          <Globe
            size={18}
            className="text-blue-700 dark:text-blue-400"
            aria-hidden="true"
          />
          <span className="font-medium text-sm text-zinc-900 dark:text-zinc-100">
            Remote<span className="font-normal text-zinc-500 dark:text-zinc-400">Connect</span>
          </span>
        </div>

        <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
          © {new Date().getFullYear()} COMM-1173 Project. Designed for educational purposes.
        </p>

        <a
          href="mailto:hello@example.com"
          aria-label="Email project team"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-900/10 dark:border-white/10 bg-[#F3F2EE] dark:bg-[#202327] text-zinc-600 dark:text-zinc-400 transition-colors duration-150 ease-out hover:border-blue-700/40 dark:hover:border-blue-400/40 hover:text-blue-700 dark:hover:text-blue-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          <Mail size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}