import { Container } from "./Container";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#2a2824] bg-[#0f0e0c] text-stone-400">
      <Container className="flex flex-col items-center gap-4 py-6 text-center text-sm">
        <p>© {year} Devon Gilliam. All rights reserved.</p>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
          <span className="uppercase tracking-[0.2em] text-stone-500">
            My socials
          </span>
          <Link
            href="https://youtube.com/@devongilliamyt?si=DTyfrdD6MnI9qX_l"
            target="_blank"
            className="transition-colors hover:text-[#c8b560]"
          >
            YouTube
          </Link>
          <Link
            href="https://www.instagram.com/devongilliam.yt?igsh=MWl6ZzVmcmV3bzkxbw%3D%3D&utm_source=qr"
            target="_blank"
            className="transition-colors hover:text-[#c8b560]"
          >
            Instagram
          </Link>
          <Link
            href="https://www.tiktok.com/@devongilliam?_r=1&_t=ZP-93mEK7pjCGd"
            target="_blank"
            className="transition-colors hover:text-[#c8b560]"
          >
            TikTok
          </Link>
        </div>
      </Container>
    </footer>
  );
}
