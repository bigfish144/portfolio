'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 mix-blend-difference">
      <Link
        href="/"
        className="font-mono text-sm tracking-widest uppercase text-white hover:opacity-60 transition-opacity"
      >
        {/* Replace with your name */}
        Your Name
      </Link>
      <nav className="flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`font-mono text-sm tracking-widest uppercase transition-opacity ${
              pathname.startsWith(link.href)
                ? 'text-white opacity-100'
                : 'text-white opacity-40 hover:opacity-100'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
