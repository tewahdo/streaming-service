'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white px-10 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">
      <div className="text-2xl font-bold">
        <Link href="/home">StreamX</Link>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex space-x-6">
        <Link href="/home" className="hover:text-red-600">Home</Link>
        <Link href="/browse" className="hover:text-red-600">Browse</Link>
        <Link href="/subscription" className="hover:text-red-600">Subscription</Link>
        <Link href="/profile" className="hover:text-red-600">Profile</Link>
        <Link href="/search" className="hover:text-red-600">Search</Link>
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-gray-800 flex flex-col items-center md:hidden py-4 space-y-2">
          <Link href="/home" className="hover:text-red-600" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/browse" className="hover:text-red-600" onClick={() => setMenuOpen(false)}>Browse</Link>
          <Link href="/subscription" className="hover:text-red-600" onClick={() => setMenuOpen(false)}>Subscription</Link>
          <Link href="/profile" className="hover:text-red-600" onClick={() => setMenuOpen(false)}>Profile</Link>
          <Link href="/search" className="hover:text-red-600" onClick={() => setMenuOpen(false)}>Search</Link>
        </div>
      )}
    </nav>
  );
}
