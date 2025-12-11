"use client";

import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import { Container } from "../components/Container";
import { motion, Variants } from "framer-motion";

// Optional: if you end up needing it later
const letters = "Different".split("");

// Framer Motion v11+: `ease` must be an Easing (array or function), not a string
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

const heroTitleVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_OUT,
    },
  },
};

const heroWordDifferentVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE_OUT,
      delay: 0.1,
    },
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
      delay: 0.2,
    },
  },
};

export default function HomePage() {
  return (
    <Container className="space-y-12 pb-20">
      {/* ───────────────────────── Navbar ───────────────────────── */}
      {/* Add Header here if you want it visible:
      <Header />
      */}

      {/* ───────────────────────── Hero ───────────────────────── */}
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-slate-300/15">
        <div
          className="
            relative h-[90vh] min-h-[560px] w-full
            md:h-[72vh] md:min-h-[520px]
            bg-cover
          "
          style={{
            backgroundImage: "url('/homepage-hero1.jpg')",
            // tweak this second % to nudge the image up/down on desktop
            backgroundPosition: "center 5%",
          }}
        >
          {/* Soft fade into page background */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/5 via-slate-950/35 to-slate-950/92" />

          {/* Hero title only (above head) */}
          <div className="relative z-10 flex h-full flex-col items-center justify-start">
            <motion.h1
              variants={heroTitleVariants}
              initial="hidden"
              animate="visible"
              className="
                mt-10 sm:mt-12 md:mt-14
                text-center text-3xl sm:text-4xl md:text-5xl
                font-semibold text-slate-50
                drop-shadow-[0_10px_40px_rgba(15,23,42,0.9)]
              "
            >
              <span className="inline-block mr-2">Do Today</span>
              <motion.span
                variants={heroWordDifferentVariants}
                className="inline-block bg-gradient-to-r from-emerald-300 via-cyan-300 to-sky-300 bg-clip-text text-transparent"
              >
                Different
              </motion.span>
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Hero subtitle below image */}
      <motion.p
        variants={heroSubtitleVariants}
        initial="hidden"
        animate="visible"
        className="mt-4 max-w-xl mx-auto text-center text-sm sm:text-base text-slate-200"
      >
        Welcome! I&apos;m <span className="font-semibold">Devon Gilliam</span>,
        a content creator and self-transformation coach.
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
        <p className="text-sm text-slate-300 max-w-sm">
          Join my newsletter for weekly inspiration and updates on upcoming
          events.
        </p>
        <Link
          href="https://northwoodshamannews.beehiiv.com/"
          target="_blank"
          className="inline-flex items-center rounded-full border border-slate-400/40 bg-slate-950/70 px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:border-emerald-200 hover:text-emerald-100"
        >
          Join now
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
            href="https://www.youtube.com/@northwoodshaman"
            target="_blank"
            className="rounded-full border border-slate-400/50 px-4 py-1.5 text-sm font-medium text-slate-100 transition hover:border-emerald-200 hover:text-emerald-100"
          >
            YouTube
          </Link>
          <Link
            href="https://www.instagram.com/northwoodshaman/?hl=en"
            target="_blank"
            className="rounded-full border border-slate-400/50 px-4 py-1.5 text-sm font-medium text-slate-100 transition hover:border-emerald-200 hover:text-emerald-100"
          >
            Instagram
          </Link>
          <Link
            href="https://www.tiktok.com/@northwoodshaman?lang=en"
            target="_blank"
            className="rounded-full border border-slate-400/50 px-4 py-1.5 text-sm font-medium text-slate-100 transition hover:border-emerald-200 hover:text-emerald-100"
          >
            TikTok
          </Link>
        </div>
      </motion.section>
    </Container>
  );
}
