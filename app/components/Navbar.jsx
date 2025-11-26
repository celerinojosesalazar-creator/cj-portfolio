"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[var(--card)] dark:bg-gray-900 shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 font-bold text-xl text-accent">
            CJ's Personal Portfolio
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#home" className="hover:text-accent transition-colors">Home</a>
            <a href="#about" className="hover:text-accent transition-colors">About</a>
            <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
            <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-muted focus:outline-none"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[var(--card)] dark:bg-gray-900 px-4 py-2 space-y-2">
          <a href="#home" className="block hover:text-accent transition-colors">Home</a>
          <a href="#about" className="block hover:text-accent transition-colors">About</a>
          <a href="#projects" className="block hover:text-accent transition-colors">Projects</a>
          <a href="#contact" className="block hover:text-accent transition-colors">Contact</a>
        </div>
      )}
    </nav>
  );
}
