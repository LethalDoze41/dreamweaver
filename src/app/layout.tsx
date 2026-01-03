import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DreamWeaver AI",
  description: "Generate personalized bedtime stories for your children.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-900 text-white`}>
        <header className="p-4 bg-gray-800">
          <h1 className="text-2xl font-bold">DreamWeaver AI</h1>
        </header>
        <main className="p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
