"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useTransform, type Variants } from "framer-motion";

import { Container } from "../../components/Container";

/* ─────────────────────────────────────────────
   Simple animation variants
   ───────────────────────────────────────────── */
/* ─────────────────────────────────────────────
   Simple animation variants
   ───────────────────────────────────────────── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      // cubic-bezier equivalent of "easeOut"
      ease: [0.16, 1, 0.3, 1],
    },
  },
};


/* ─────────────────────────────────────────────
   Reusable hover / parallax card
   ───────────────────────────────────────────── */
type HoverCardProps = {
  className?: string;
  children: React.ReactNode;
};

function HoverCard({ className = "", children }: HoverCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-20, 20], [8, -8]);
  const rotateY = useTransform(x, [-20, 20], [-8, 8]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set((offsetX / rect.width) * 40);
    y.set((offsetY / rect.height) * 40);
  }

  function resetTilt() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className={`[transform-style:preserve-3d] transition-transform duration-200 ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Default export – the page component
   ───────────────────────────────────────────── */
export default function CoachingPage() {
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Container className="space-y-10 pb-20">
     

      {/* Hero / intro */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="relative mt-6"
      >
        <div className="pointer-events-none absolute -top-24 left-1/3 h-56 w-56 rounded-full bg-teal-300/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-52 w-52 rounded-full bg-purple-400/20 blur-3xl" />

        <HoverCard className="relative mx-auto max-w-5xl rounded-3xl">
          <div className="relative flex flex-col gap-8 rounded-3xl border border-slate-300/20 bg-slate-950/85 p-6 sm:p-8 shadow-[0_20px_60px_rgba(15,23,42,0.9)] md:flex-row md:items-center">
            <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-slate-300/25 bg-slate-900/80">
              <Image
                src="/devg7.jpeg"
                alt="Devon Gilliam"
                width={768}
                height={1365}
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="space-y-4 md:flex-1">
              <h1 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
                1-1 self-transformation coaching
              </h1>
              <p className="text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                As a self-transformation coach, my job is to help you remember
                the power and potential you hold within yourself to create a
                life led by fulfillment, balance, spiritual connection, and
                abundance.
              </p>
            </div>
          </div>
        </HoverCard>
      </motion.section>

           {/* Program outcomes */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto mt-10 max-w-5xl"
      >
        <div className="rounded-3xl border border-slate-300/15 bg-slate-950/90 p-6 sm:p-8">
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-[0.22em] text-slate-300">
            In my coaching program, you will:
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <ul className="space-y-3 text-sm text-slate-100">
              <li className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-emerald-300 before:shadow-[0_0_14px_rgba(45,212,191,0.85)]">
                Develop deep self-love and grounded confidence.
              </li>
              <li className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-sky-300 before:shadow-[0_0_14px_rgba(125,211,252,0.85)]">
                Awaken practical spiritual wisdom and inner guidance.
              </li>
              <li className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-violet-300 before:shadow-[0_0_14px_rgba(196,181,253,0.85)]">
                Get clarity on your purpose and what you&apos;re here to do.
              </li>
              <li className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-amber-300 before:shadow-[0_0_14px_rgba(252,211,77,0.85)]">
                Become radically authentic in how you show up in life.
              </li>
            </ul>

            <ul className="space-y-3 text-sm text-slate-100">
              <li className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-rose-300 before:shadow-[0_0_14px_rgba(253,164,175,0.85)]">
                Untangle negative thought patterns and self-sabotage.
              </li>
              <li className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-emerald-300 before:shadow-[0_0_14px_rgba(45,212,191,0.85)]">
                Integrate past heartbreak, trauma, or spiritual openings.
              </li>
              <li className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-sky-300 before:shadow-[0_0_14px_rgba(125,211,252,0.85)]">
                Learn how to live with passion, devotion, and joy.
              </li>
              <li className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-violet-300 before:shadow-[0_0_14px_rgba(196,181,253,0.85)]">
                Receive tools you can keep using long after coaching ends.
              </li>
            </ul>
          </div>
        </div>
      </motion.section>


      {/* Program structure */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-4xl"
      >
        <HoverCard className="rounded-3xl">
          <div className="space-y-5 rounded-3xl border border-slate-300/15 bg-[length:220%_220%] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 animate-soft-gradient p-6 sm:p-7">
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-slate-50">
                Inside the coaching container, you&apos;ll receive:
              </h2>
              <ul className="space-y-2 text-sm text-slate-200">
                <li>• Two 60-minute private sessions per month</li>
                <li>• Access to weekly texting support</li>
                <li>
                  • Priority response to any comments, replies, or notifications
                  from you
                </li>
              </ul>
            </div>

            <p className="text-sm font-medium text-emerald-200">
              Coaching is <span className="font-semibold">$200 per month</span>.
              Cancel anytime — no hard feelings, just honest connection.
            </p>
          </div>
        </HoverCard>
      </motion.section>

      {/* Discovery call CTA */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-3xl"
      >
        <HoverCard className="rounded-3xl">
          <div className="flex flex-col items-center space-y-4 rounded-3xl border border-slate-300/15 bg-slate-950/90 p-6 text-center sm:p-7">
            <h2 className="text-lg font-semibold text-slate-50">
              let&apos;s get to know each other a little bit.
            </h2>
            <p className="max-w-md text-sm text-slate-300">
              Book a free 45-minute discovery call to see how we mesh and how I can
              support you.
            </p>
            <Link
              href="https://calendly.com/devonrileygilliam/discovery-call"
              target="_blank"
              className="inline-flex items-center rounded-full bg-emerald-300 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-300/40 transition hover:-translate-y-[1px] hover:bg-emerald-200"
            >
              Book a free call
            </Link>
          </div>
        </HoverCard>
      </motion.section>
    </Container>
  );
}
