
import Link from "next/link";
import { BookOpen, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brown-900 text-cream-100 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-center gap-4">
          <Link href="/" className="flex items-center gap-2 hover:text-cream-50 transition-colors">
            <BookOpen className="w-6 h-6" />
            <span className="font-serif text-lg font-bold">The Reading Circle</span>
          </Link>
          
          <div className="flex items-center gap-6 text-sm">
            <Link href="/about" className="hover:text-cream-50 transition-colors">
              About
            </Link>
            <Link href="/contact" className="flex items-center gap-1 hover:text-cream-50 transition-colors">
              <Mail className="w-4 h-4" />
              Contact
            </Link>
          </div>

          <p className="text-xs text-cream-100/60 text-center">
            © {new Date()?.getFullYear() ?? 2024} The Reading Circle. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
