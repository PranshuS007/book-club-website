
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, Sparkles } from "lucide-react";
import { booksData } from "@/lib/books-data";

export function generateStaticParams() {
  return booksData?.map((book) => ({
    title: encodeURIComponent(book?.title ?? ""),
  })) ?? [];
}

export default function BookDetailPage({ params }: { params: { title: string } }) {
  const decodedTitle = decodeURIComponent(params?.title ?? "");
  const book = booksData?.find((b) => b?.title === decodedTitle);

  if (!book) {
    notFound();
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/books"
          className="inline-flex items-center gap-2 text-brown-700 hover:text-brown-900 mb-8 font-sans transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Books
        </Link>

        {/* Book Header */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-1">
            <div className="relative aspect-[2/3] bg-brown-100 rounded-lg overflow-hidden shadow-xl sticky top-24">
              <Image
                src={book?.coverImage ?? ""}
                alt={`Cover of ${book?.title ?? "book"}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-8">
              <p className="text-brown-500 text-sm font-medium mb-2">{book?.genre ?? "Genre"}</p>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-brown-900 mb-2">
                {book?.title ?? "Book Title"}
              </h1>
              <p className="text-brown-700 text-xl mb-6">by {book?.author ?? "Author"}</p>

              <div className="prose prose-brown max-w-none">
                {book?.description?.split("\n\n")?.map((paragraph: string, index: number) => (
                  <p key={index} className="text-brown-700 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Why Good for Book Club */}
        <div className="bg-brown-100 rounded-lg shadow-md p-8 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-accent" />
            <h2 className="font-serif text-2xl font-bold text-brown-900">
              Why This Book is Perfect for Discussion
            </h2>
          </div>
          <p className="text-brown-700 leading-relaxed">
            {book?.whyGoodForBookClub ?? "Great for book clubs"}
          </p>
        </div>

        {/* Discussion Questions */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-center gap-2 mb-6">
            <MessageCircle className="w-6 h-6 text-accent" />
            <h2 className="font-serif text-2xl font-bold text-brown-900">
              Discussion Questions
            </h2>
          </div>
          <div className="space-y-4">
            {book?.discussionQuestions?.map((question: string, index: number) => (
              <div
                key={index}
                className="bg-cream-50 rounded-lg p-5 hover:bg-cream-100 transition-colors"
              >
                <div className="flex gap-3">
                  <span className="font-serif text-lg font-bold text-accent flex-shrink-0">
                    {index + 1}.
                  </span>
                  <p className="text-brown-800 leading-relaxed">{question ?? "Question"}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
