"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "All Products", href: "/all-product" },
  { label: "New Arrivals", href: "/all-product/new-arrivals" },
  { label: "Men", href: "/all-product/men" },
  { label: "Women", href: "/all-product/women" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:gap-6 md:px-6 lg:py-4">
          
          {/* Logo + Button */}
          <div className="flex w-full items-center justify-between sm:w-auto sm:justify-start">
            <Link
              href="/"
              className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-slate-900"
            >
              <Image src={'/assets/img/wil.png'} alt="logo" width={150}  height={50} style={{filter:'brightness(0)'}}/>
            </Link>

            {/* Mobile Button */}
            <button
              onClick={() => setIsOpen(true)}
              className="sm:hidden inline-flex items-center gap-2 rounded-full border border-slate-300 px-3 py-1 text-sm font-medium text-slate-700 hover:bg-slate-100 transition"
            >
              Menu
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden sm:flex flex-1 items-center justify-center gap-6 text-sm font-medium text-slate-700">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-slate-900"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Icons (same as before) */}
          <div className="flex w-full items-center justify-center md:justify-between gap-2 sm:w-auto">
            <button className="icon-btn">🔍</button>
            <button className="icon-btn">❤️</button>
            <button className="icon-btn">👤</button>
            <button className="icon-btn">🛒</button>
          </div>
        </div>
      </header>

      {/* MOBILE SIDEBAR MENU */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-300 ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Sidebar */}
        <div
          className={`absolute left-0 top-0 h-full w-64 bg-white shadow-xl pt-8 pb-10 px-6 transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Close */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute right-4 top-4 text-xl text-slate-700 hover:text-black transition"
          >
            ✕
          </button>

          {/* Mobile Menu Items */}
          <nav className="mt-10 flex flex-col gap-6 text-lg font-medium text-slate-700">
            {navItems.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`border-b border-slate-200 pb-2 transform transition-all duration-300 delay-${
                  i * 75
                } ${isOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
