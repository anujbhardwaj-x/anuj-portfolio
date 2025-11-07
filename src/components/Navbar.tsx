'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur border-b border-white/10 py-4 px-8 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold text-purple-400">Anuj Bhardwaj</Link>
      <div className="space-x-6 text-sm text-gray-300">
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/experience">Experience</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
