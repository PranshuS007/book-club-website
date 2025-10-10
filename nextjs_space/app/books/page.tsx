
import Link from "next/link";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import { booksData } from "@/lib/books-data";

export default function BooksPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-brown-900 rounded-full mb-4">
            <BookOpen className="w-8 h-8 text-cream-50" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-brown-900 mb-4">
            Our Book Collection
          </h1>
          <p className="text-brown-700 text-lg max-w-3xl mx-auto leading-relaxed">
            Twelve carefully selected books spanning diverse genres and perspectives, 
            each chosen for its ability to spark meaningful conversation and deeper understanding.
          </p>
        </div>

        {/* Books Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {booksData?.map((book, index) => (
            <BookCard key={book?.title ?? `book-${index}`} book={book} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

function BookCard({ book, index }: { book: any; index: number }) {
  return (
    <Link
      href={`/books/${encodeURIComponent(book?.title ?? "")}`}
      className="group bg-white rounded-lg shadow-md hover:shadow-2xl transition-all overflow-hidden animate-fade-in-up"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="relative aspect-[2/3] bg-brown-100">
        <Image
          src={book?.coverImage ?? ""}
          alt={`Cover of ${book?.title ?? "book"}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-serif text-base font-bold text-brown-900 mb-1 line-clamp-2 group-hover:text-accent transition-colors">
          {book?.title ?? "Book Title"}
        </h3>
        <p className="text-brown-600 text-sm mb-1">{book?.author ?? "Author"}</p>
        <p className="text-brown-500 text-xs">{book?.genre ?? "Genre"}</p>
      </div>
    </Link>
  );
}
