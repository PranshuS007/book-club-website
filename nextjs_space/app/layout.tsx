
import type { Metadata } from "next";
import { Libre_Baskerville, Open_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-libre-baskerville",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  title: "The Reading Circle - A Literary Book Club",
  description: "Join us in exploring diverse, thought-provoking literature that sparks meaningful conversations and deeper understanding.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${libreBaskerville.variable} ${openSans.variable}`}>
      <body className="min-h-screen bg-cream-50 text-brown-900">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
