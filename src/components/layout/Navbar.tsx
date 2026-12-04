
"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { name: "About", href: "/#about" },
  { name: "Projects", href: "/#projects" },
  { name: "Skills", href: "/#skills" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative z-50 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 md:px-12"
    >
      {/* Logo */}
      <Link
        href="/#home"
        className="text-xl font-bold tracking-tight"
        onClick={() => setMenuOpen(false)}
      >
        NADIA<span className="text-[#38d9ff]">.</span>DEV
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden items-center gap-10 md:flex">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-sm text-gray-400 transition-colors duration-300 hover:text-[#38d9ff]"
          >
            {link.name}
          </Link>
        ))}
      </nav>

      {/* Desktop Contact Button */}
      <Link
        href="/#contact"
        className="hidden items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm transition-all duration-300 hover:border-[#38d9ff] hover:text-[#38d9ff] md:flex"
      >
        Let&apos;s Talk <ArrowUpRight size={16} />
      </Link>

      {/* Mobile Menu Button */}
      <button
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
        className="relative z-50 md:hidden"
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute left-0 right-0 top-full overflow-hidden border-b border-white/10 bg-[#11141b] md:hidden"
          >
            <div className="flex flex-col gap-6 px-6 py-8">
              {[
                ...navLinks,
                { name: "Education", href: "/#education" },
                { name: "Contact", href: "/#contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-lg text-gray-300 transition-colors hover:text-[#38d9ff]"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
