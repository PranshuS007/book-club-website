
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export function Header() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/books", label: "Books" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-brown-900/95 backdrop-blur-sm shadow-md"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-cream-50 hover:text-cream-100 transition-colors">
            <BookOpen className="w-7 h-7" />
            <span className="font-serif text-xl font-bold">The Reading Circle</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href ?? "/"}
                className={`font-sans text-sm font-medium transition-colors relative ${
                  pathname === link?.href
                    ? "text-cream-50"
                    : "text-cream-100/80 hover:text-cream-50"
                }`}
              >
                {link?.label ?? "Link"}
                {pathname === link?.href && (
                  <motion.div
                    layoutId="underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-cream-50"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Link
              href="/books"
              className="text-cream-50 hover:text-cream-100 transition-colors font-sans text-sm font-medium"
            >
              Browse Books
            </Link>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
