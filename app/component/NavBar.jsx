"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-primary text-white px-6 py-4">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold">
          QuizMaster
        </Link>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="hover:text-accent transition">
            Home
          </Link>
          <Link href="/categories" className="hover:text-accent transition">
            Categories
          </Link>
          <Link href="/leaderboard" className="hover:text-accent transition">
            Leaderboard
          </Link>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="border border-white px-4 py-1.5 rounded-lg hover:bg-white hover:text-primary transition"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="bg-accent hover:bg-cta-hover text-white px-4 py-1.5 rounded-lg transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}
