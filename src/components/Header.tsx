"use client";

import Link from "next/link";
import { useState } from "react";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-light/40 dark:border-border-dark/40 glass-effect transition-all duration-300">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 h-18 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-1 group select-none">
          <span className="font-serif text-xl font-black tracking-tight text-neutral-900 dark:text-white transition-colors">
            chaptr
            <span className="text-brand-green group-hover:scale-125 inline-block transition-transform duration-200">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            href="/bert"
            className="font-sans text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-850 dark:hover:text-neutral-100 font-semibold tracking-wide transition-colors"
          >
            Examples
          </Link>
          <a
            href="/#pricing"
            className="font-sans text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-850 dark:hover:text-neutral-100 font-semibold tracking-wide transition-colors"
          >
            Pricing
          </a>
          <Link
            href="/dashboard"
            className="font-sans text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-850 dark:hover:text-neutral-100 font-semibold tracking-wide transition-colors"
          >
            Log in
          </Link>
        </nav>

        {/* Right CTA / Toggle */}
        <div className="hidden md:flex items-center space-x-5">
          <ThemeToggle />
          <Button href="/dashboard" variant="primary" className="px-5 py-2">
            Get started
          </Button>
        </div>

        {/* Mobile Menu Button & Toggle */}
        <div className="flex items-center space-x-3.5 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100/50 dark:hover:bg-neutral-800/40 transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border-light/50 dark:border-border-dark/50 bg-bg-light/95 dark:bg-bg-dark/95 backdrop-blur-md px-6 py-6 space-y-4 animate-fade-in">
          <Link
            href="/bert"
            onClick={() => setIsOpen(false)}
            className="block font-sans text-sm font-semibold text-neutral-600 dark:text-neutral-350 hover:text-[#2B543A] py-1.5"
          >
            Examples
          </Link>
          <a
            href="/#pricing"
            onClick={() => setIsOpen(false)}
            className="block font-sans text-sm font-semibold text-neutral-600 dark:text-neutral-350 hover:text-[#2B543A] py-1.5"
          >
            Pricing
          </a>
          <Link
            href="/dashboard"
            onClick={() => setIsOpen(false)}
            className="block font-sans text-sm font-semibold text-neutral-600 dark:text-neutral-350 hover:text-[#2B543A] py-1.5"
          >
            Log in
          </Link>
          <div className="pt-3">
            <Button
              href="/dashboard"
              onClick={() => setIsOpen(false)}
              variant="primary"
              className="w-full text-center py-3"
            >
              Get started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
