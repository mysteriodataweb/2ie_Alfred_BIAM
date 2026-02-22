import React from 'react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-700/70 bg-slate-950/95 backdrop-blur">
      <nav className="navbar mx-auto max-w-7xl px-4 text-slate-100 sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center gap-1 sm:gap-2">
          <Link href="/home" className="btn btn-ghost text-base text-cyan-100 sm:text-lg">2iE</Link>
          <Link href="/apropos" className="btn btn-ghost text-sm sm:text-base">About</Link>
          <Link href="/connexion" className="btn btn-ghost text-sm sm:text-base">Connection</Link>
          <Link href="/inscription" className="btn btn-ghost text-sm sm:text-base">Inscription</Link>
          <Link href="/contact" className="btn btn-ghost text-sm sm:text-base">Contact</Link>
        </div>
        <div className="flex-none">
          <button className="btn btn-square btn-ghost" aria-label="Menu">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="inline-block h-5 w-5 stroke-current"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
              />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
