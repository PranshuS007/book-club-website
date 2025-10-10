
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Users, MessageCircle, ArrowRight } from "lucide-react";
import { booksData } from "@/lib/books-data";
import { motion } from "framer-motion";

export default function HomePage() {
  // Featured books (first 6)
  const featuredBooks = booksData?.slice(0, 6) ?? [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brown-800 to-brown-900 text-cream-50 py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              Welcome to The Reading Circle
            </h1>
            <p className="text-lg md:text-xl text-cream-100/90 mb-8 leading-relaxed" style={{ animationDelay: "0.2s" }}>
              Discover diverse, thought-provoking literature that sparks meaningful conversations 
              and deeper understanding through the shared joy of reading.
            </p>
            <Link
              href="/books"
              className="inline-flex items-center gap-2 bg-cream-50 text-brown-900 px-8 py-3 rounded-md font-sans font-semibold hover:bg-cream-100 transition-all shadow-lg hover:shadow-xl hover:scale-105"
              style={{ animationDelay: "0.4s" }}
            >
              Explore Our Collection
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-cream-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<BookOpen className="w-8 h-8" />}
              title="Diverse Selection"
              description="From contemporary fiction to timeless classics, our curated collection spans genres and perspectives."
            />
            <FeatureCard
              icon={<MessageCircle className="w-8 h-8" />}
              title="Discussion Questions"
              description="Each book comes with thoughtful questions designed to deepen your understanding and spark conversation."
            />
            <FeatureCard
              icon={<Users className="w-8 h-8" />}
              title="Community Focus"
              description="Perfect for book clubs seeking meaningful discussions about themes that matter."
            />
          </div>
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-brown-900 mb-4">
              Featured Books
            </h2>
            <p className="text-brown-700 text-lg max-w-2xl mx-auto">
              Explore our carefully selected collection of books that promise engaging discussions
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredBooks?.map((book, index) => (
              <BookCard key={book?.title ?? `book-${index}`} book={book} index={index} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/books"
              className="inline-flex items-center gap-2 bg-brown-900 text-cream-50 px-6 py-3 rounded-md font-sans font-semibold hover:bg-brown-800 transition-all shadow-md hover:shadow-lg"
            >
              View All Books
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-brown-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-brown-900 mb-6">
            Join Our Reading Community
          </h2>
          <p className="text-brown-700 text-lg mb-8 max-w-2xl mx-auto">
            Have questions or want to suggest a book? We'd love to hear from you.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-brown-900 text-cream-50 px-8 py-3 rounded-md font-sans font-semibold hover:bg-brown-800 transition-all shadow-md hover:shadow-lg"
          >
            Get in Touch
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-cream-50 rounded-lg p-6 shadow-md hover:shadow-xl transition-all">
      <div className="text-accent mb-4">{icon}</div>
      <h3 className="font-serif text-xl font-bold text-brown-900 mb-2">{title ?? "Feature"}</h3>
      <p className="text-brown-700">{description ?? "Description"}</p>
    </div>
  );
}

function BookCard({ book, index }: { book: any; index: number }) {
  return (
    <Link
      href={`/books/${encodeURIComponent(book?.title ?? "")}`}
      className="group bg-white rounded-lg shadow-md hover:shadow-2xl transition-all overflow-hidden"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="relative aspect-[2/3] bg-brown-100">
        <Image
          src={book?.coverImage ?? ""}
          alt={`Cover of ${book?.title ?? "book"}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-5">
        <h3 className="font-serif text-lg font-bold text-brown-900 mb-1 group-hover:text-accent transition-colors">
          {book?.title ?? "Book Title"}
        </h3>
        <p className="text-brown-600 text-sm mb-2">{book?.author ?? "Author"}</p>
        <p className="text-brown-500 text-xs">{book?.genre ?? "Genre"}</p>
      </div>
    </Link>
  );
}
