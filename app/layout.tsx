import type { Metadata } from "next";
import "./globals.css";
import  Header  from "../components/Header";
import { Footer } from "../components/Footer";

export const metadata: Metadata = {
  title: "Do Today Different | Devon Gilliam",
  description:
    "Self-transformation coaching, spirituality, and inner alignment with Devon Gilliam.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-zinc-950">
      <body className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-950 to-zinc-900 text-zinc-50 antialiased">
        <div className="flex min-h-screen flex-col">
           
            <Header />
          <main className="flex-1 pb-16 pt-8">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
