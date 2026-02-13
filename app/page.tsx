"use client";

import Link from "next/link";
import Header from "@/components/Header";
import { Container } from "../components/Container";
import { motion, Variants } from "framer-motion";
import { Youtube, Instagram, Music2 } from "lucide-react";

// Framer Motion easing
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.95,     // slower
      ease: EASE_OUT,
    },
  },
};


// Hero title fades in smoothly (no typing)
const heroTitleVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" as any },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)" as any,
    transition: { duration: 1.1, ease: EASE_OUT },
  },
};

const heroSubtitleVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE_OUT,
      delay: 0.25,
    },
  },
};

export default function HomePage() {
  return (
    <Container className="space-y-12 pb-20">
      {/* ───────────────────────── Hero ───────────────────────── */}
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-slate-300/15">
        <div
          className="
            relative h-[62vh] min-h-[420px] w-full
            md:h-[58vh] md:min-h-[420px]
            bg-cover
          "
          style={{
            backgroundImage: "url('/homepage-hero1.jpg')",
            // Crops slightly lower (below shoulders) while keeping text/CTA visible sooner
            backgroundPosition: "center 15%",
          }}
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/5 via-slate-950/35 to-slate-950/92" />

          <div className="relative z-10 flex h-full flex-col items-center justify-start">
            <motion.h1
              variants={heroTitleVariants}
              initial="hidden"
              animate="visible"
              className="
                mt-8 sm:mt-10 md:mt-12
                text-center
                text-4xl sm:text-5xl md:text-6xl
                font-semibold text-slate-50
                drop-shadow-[0_12px_45px_rgba(15,23,42,0.95)]
              "
            >
              <span className="mr-2">Do Today</span>
              <span
                className="
                  bg-gradient-to-r from-emerald-300 via-cyan-300 to-sky-300
                  bg-clip-text text-transparent
                  drop-shadow-[0_14px_55px_rgba(34,211,238,0.22)]
                "
              >
                Different
              </span>
            </motion.h1>
          </div>
        </div>
      </div>
{/* Subtitle */}
<motion.p
  variants={heroSubtitleVariants}
  initial="hidden"
  animate="visible"
  className="
    mt-5 mx-auto max-w-xl
    text-center
    text-base sm:text-lg
    font-medium
    text-slate-100
    tracking-tight
  "
>
  Welcome! I&apos;m{" "}
  <span className="font-semibold text-slate-50">
    Devon Gilliam
  </span>
  , a content creator and self-transformation coach.
</motion.p>


      {/* ───────────────────── Coaching section ───────────────────── */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-3xl mx-auto space-y-4 text-center flex flex-col items-center rounded-3xl border border-slate-300/15 bg-slate-950/85 p-6 sm:p-7 shadow-[0_18px_50px_rgba(15,23,42,0.8)]"
      >
        <h2 className="text-lg font-semibold text-slate-50">
          Interested in working together?
        </h2>
        <p className="text-sm text-slate-300 max-w-sm">
          Check out my coaching program here.
        </p>
        <Link
          href="/coaching"
          className="inline-flex items-center rounded-full bg-emerald-300 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-300/40 transition hover:-translate-y-[1px] hover:bg-emerald-200"
        >
          Coaching Program
        </Link>
      </motion.section>

      {/* ───────────────────── Inner Shift Society section ───────────────────── */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-3xl mx-auto space-y-4 text-center flex flex-col items-center rounded-3xl border border-slate-300/15 bg-gradient-to-br from-slate-950 via-slate-900 to-purple-950/85 p-6 sm:p-7 shadow-[0_20px_50px_rgba(15,23,42,0.85)]"
      >
        <h2 className="text-lg font-semibold text-slate-50">
          Join the Inner Shift Society!
        </h2>
        <p className="text-sm text-slate-100 max-w-sm">
          A growing community of like-minded individuals.
        </p>
        <Link
          href="https://innershiftsociety.carrd.co/"
          target="_blank"
          className="inline-flex items-center rounded-full bg-purple-300 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-purple-400/40 transition hover:-translate-y-[1px] hover:bg-purple-200"
        >
          Join now
        </Link>
      </motion.section>

     {/* ───────────────────── Newsletter section ───────────────────── */}
<motion.section
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  className="max-w-3xl mx-auto space-y-4 text-center flex flex-col items-center rounded-3xl border border-slate-300/15 bg-slate-950/85 p-6 sm:p-7"
>
  <h2 className="text-lg font-semibold text-slate-50">
    Join The Newsletter!
  </h2>

  <p className="text-sm text-slate-300 max-w-sm">
    Join my newsletter for weekly inspiration and updates on upcoming events.
  </p>

  <Link
    href="https://devongilliam.beehiiv.com/"
    target="_blank"
    className="
      relative inline-flex items-center justify-center
      rounded-full px-6 py-2.5 text-sm font-semibold text-slate-950
      bg-gradient-to-r from-emerald-300 via-cyan-300 to-sky-300
      shadow-lg shadow-cyan-400/25
      transition hover:-translate-y-[1px]
    "
  >
    <span className="absolute -inset-[2px] rounded-full bg-gradient-to-r from-emerald-300 via-cyan-300 to-sky-300 opacity-40 blur-lg" />
    <span className="relative">Join now</span>
  </Link>
</motion.section>


      {/* ───────────────────── Socials section ───────────────────── */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-3xl mx-auto space-y-5 rounded-3xl border border-slate-300/15 bg-slate-950/90 p-6 text-center sm:p-7"
      >
        <h2 className="text-lg font-semibold text-slate-50">My socials</h2>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          Connect with me across platforms for new videos, teachings, and
          behind-the-scenes reflections.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
         <Link
  href="https://youtube.com/@devongilliamyt?si=DTyfrdD6MnI9qX_l"
  target="_blank"
  className="
    relative inline-flex items-center gap-2
    rounded-full px-4 py-1.5 text-sm font-medium
    text-slate-950
    bg-gradient-to-r from-red-300 via-pink-300 to-rose-300
    shadow-md shadow-rose-400/30
    transition hover:-translate-y-[1px]
  "
>
  <span className="absolute -inset-[2px] rounded-full bg-gradient-to-r from-red-300 via-pink-300 to-rose-300 opacity-40 blur-md" />
  <span className="relative flex items-center gap-2">
    <Youtube className="h-4 w-4" />
    YouTube
  </span>
</Link>

         <Link
  href="https://www.instagram.com/devongilliam.yt?igsh=MWl6ZzVmcmV3bzkxbw%3D%3D&utm_source=qr"
  target="_blank"
  className="
    relative inline-flex items-center gap-2
    rounded-full px-4 py-1.5 text-sm font-medium
    text-slate-950
    bg-gradient-to-r from-purple-300 via-pink-300 to-orange-300
    shadow-md shadow-pink-400/30
    transition hover:-translate-y-[1px]
  "
>
  <span className="absolute -inset-[2px] rounded-full bg-gradient-to-r from-purple-300 via-pink-300 to-orange-300 opacity-40 blur-md" />
  <span className="relative flex items-center gap-2">
    <Instagram className="h-4 w-4" />
    Instagram
  </span>
</Link>


          {/* Lucide doesn't have a TikTok glyph; Music2 is a clean stand-in */}
         <Link
  href="https://www.tiktok.com/@devongilliam?_r=1&_t=ZP-93mEK7pjCGd"
  target="_blank"
  className="
    relative inline-flex items-center gap-2
    rounded-full px-4 py-1.5 text-sm font-medium
    text-slate-950
    bg-gradient-to-r from-cyan-300 via-emerald-300 to-lime-300
    shadow-md shadow-emerald-400/30
    transition hover:-translate-y-[1px]
  "
>
  <span className="absolute -inset-[2px] rounded-full bg-gradient-to-r from-cyan-300 via-emerald-300 to-lime-300 opacity-40 blur-md" />
  <span className="relative flex items-center gap-2">
    <Music2 className="h-4 w-4" />
    TikTok
  </span>
</Link>

        </div>
      </motion.section>
    </Container>
  );
}
