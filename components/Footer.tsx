import { Container } from "./Container";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-400">
      <Container className="flex flex-col gap-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Devon Gilliam. All rights reserved.</p>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span className="uppercase tracking-[0.2em] text-zinc-500">
            My socials
          </span>
          <Link
            href="https://www.youtube.com/@northwoodshaman"
            target="_blank"
            className="hover:text-emerald-300"
          >
            YouTube
          </Link>
          <Link
            href="https://www.instagram.com/northwoodshaman/?hl=en"
            target="_blank"
            className="hover:text-emerald-300"
          >
            Instagram
          </Link>
          <Link
            href="https://www.tiktok.com/@northwoodshaman?lang=en"
            target="_blank"
            className="hover:text-emerald-300"
          >
            TikTok
          </Link>
        </div>
      </Container>
    </footer>
  );
}
