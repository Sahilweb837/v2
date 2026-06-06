"use client";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-[100] bg-white/90 backdrop-blur-md shadow-[var(--shadow)] h-[var(--header-height)]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        <div className="flex-shrink-0 font-bold text-2xl text-[var(--first-color)]">
          <Link href="/">SkillCampus</Link>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8 items-center font-medium">
          <Link href="/" className="text-gray-800 hover:text-[var(--first-color)] transition-colors">Home</Link>
          <Link href="/courses" className="text-gray-800 hover:text-[var(--first-color)] transition-colors">Courses</Link>
          <Link href="/dashboard" className="text-gray-800 hover:text-[var(--first-color)] transition-colors">Dashboard</Link>
          <Link href="/login" className="bg-[var(--first-color)] text-white px-5 py-2 rounded-md hover:opacity-90 transition-opacity">Login</Link>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800 focus:outline-none">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden absolute top-[var(--header-height)] left-0 w-full bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 space-y-4 flex flex-col font-medium">
            <Link href="/" className="block text-gray-800 hover:text-[var(--first-color)]" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/courses" className="block text-gray-800 hover:text-[var(--first-color)]" onClick={() => setIsOpen(false)}>Courses</Link>
            <Link href="/dashboard" className="block text-gray-800 hover:text-[var(--first-color)]" onClick={() => setIsOpen(false)}>Dashboard</Link>
            <Link href="/login" className="block text-[var(--first-color)] font-semibold" onClick={() => setIsOpen(false)}>Login</Link>
          </div>
        </div>
      )}
    </header>
  );
}
