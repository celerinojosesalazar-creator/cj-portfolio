"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all 
                  ${scrolled ? "bg-card shadow-md" : "bg-transparent"}`}
      style={{ color: "var(--muted)" }}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <span className="text-2xl font-bold text-accent cursor-pointer" onClick={() => scrollToSection("home")}>
          CJ'S PERSONAL PORTFOLIO
        </span>

        <ul className="flex gap-6">
          <li className="cursor-pointer hover:text-accent" onClick={() => scrollToSection("home")}>
            Home
          </li>
          <li className="cursor-pointer hover:text-accent" onClick={() => scrollToSection("about")}>
            About
          </li>
          <li className="cursor-pointer hover:text-accent" onClick={() => scrollToSection("projects")}>
            Projects
          </li>
          <li className="cursor-pointer hover:text-accent" onClick={() => scrollToSection("contact")}>
            Contact
          </li>
        </ul>
      </div>
    </nav>
  );
}
