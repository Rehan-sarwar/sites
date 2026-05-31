import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DogBlog - Everything About Your Furry Friend",
    template: "%s | DogBlog",
  },
  description:
    "Discover expert tips on dog breeds, training, health, nutrition, and everything you need to give your pup the best life possible.",
  keywords: [
    "dog blog",
    "dog breeds",
    "dog training",
    "dog health",
    "dog food",
    "puppy care",
  ],
  authors: [{ name: "DogBlog" }],
  openGraph: {
    title: "DogBlog - Everything About Your Furry Friend",
    description:
      "Discover expert tips on dog breeds, training, health, nutrition, and everything you need to give your pup the best life possible.",
    type: "website",
    locale: "en_US",
    siteName: "DogBlog",
  },
  twitter: {
    card: "summary_large_image",
    title: "DogBlog - Everything About Your Furry Friend",
    description:
      "Discover expert tips on dog breeds, training, health, nutrition, and everything you need to give your pup the best life possible.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}