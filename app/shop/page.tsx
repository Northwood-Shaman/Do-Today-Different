"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useTransform,
  MotionProps,
  Variants,
} from "framer-motion";
import { Container } from "../../components/Container";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

type HoverCardProps = {
  className?: string;
  children: React.ReactNode;
} & MotionProps;

function HoverCard({ className = "", children, ...rest }: HoverCardProps) {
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
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-[#0f0e0c] text-stone-100 font-['DM_Sans',sans-serif]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
        .font-display { font-family: 'DM Serif Display', serif; }
        .btn-gold {
          display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
          background: #c8b560; color: #0f0e0c; font-weight: 600;
          font-size: 0.8125rem; letter-spacing: 0.04em;
          padding: 0.65rem 1.6rem; border-radius: 2px;
          transition: background 0.15s, transform 0.15s;
        }
        .btn-gold:hover { background: #d9c96e; transform: translateY(-1px); }
        .card-dark { border: 1px solid #2a2824; background: #161410; border-radius: 4px; padding: 1.75rem; }
        .label-tag { font-size: 0.68rem; letter-spacing: 0.18em; text-transform: uppercase; color: #c8b560; font-weight: 600; }
      `}</style>

      <Container className="space-y-10 pb-24 pt-8">
        {/* ─── HEADER ─── */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mt-6 text-center"
        >
          <p className="label-tag mb-3">Shop</p>
          <h1 className="font-display text-4xl text-stone-50 sm:text-5xl">
            Books &amp; Writings
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-stone-400">
            Reflections and writings to support your inner journey.
          </p>
        </motion.section>

        {/* ─── TRIPPY LOVE ─── */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-5xl"
        >
          <HoverCard>
            <div className="card-dark flex flex-col gap-8 lg:flex-row lg:items-center">
              <div className="flex flex-1 flex-row items-center justify-center gap-4">
                <div className="relative h-64 w-40 overflow-hidden rounded-sm border border-[#2a2824] bg-stone-900">
                  <Image
                    src="/TLfront.jpg"
                    alt="Trippy Love front cover"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-64 w-40 overflow-hidden rounded-sm border border-[#2a2824] bg-stone-900">
                  <Image
                    src="/TLback.jpg"
                    alt="Trippy Love back cover"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
                <h2 className="font-display text-2xl text-stone-50">
                  Trippy Love
                </h2>
                <p className="text-xs uppercase tracking-[0.16em] text-stone-400">
                  A collection of talks on psychedelics, spirituality, &amp; the
                  mystery of existence
                </p>
                <p className="text-sm leading-relaxed text-stone-300">
                  A heartfelt exploration of altered states, mystical insight, and
                  the tender, human questions that arise when we open ourselves to
                  something bigger. <em>Trippy Love</em> gathers Devon&apos;s
                  reflections on psychedelics, eastern spirituality, philosophy,
                  and the raw vulnerability of being alive.
                </p>
                <Link
                  href="https://www.amazon.com/Trippy-Love-collection-psychedelics-spirituality/dp/B0DFX6ZXQ5"
                  target="_blank"
                  className="btn-gold"
                >
                  Buy Trippy Love
                </Link>
              </div>
            </div>
          </HoverCard>
        </motion.section>

        {/* ─── BECOMING ME ─── */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-5xl"
        >
          <HoverCard>
            <div className="card-dark flex flex-col gap-8 lg:flex-row lg:items-center">
              <div className="relative mx-auto h-72 w-52 shrink-0 overflow-hidden rounded-sm border border-[#2a2824] bg-stone-900">
                <Image
                  src="/BecomingMe.jpg"
                  alt="Becoming Me ebook cover"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
                <h2 className="font-display text-2xl text-stone-50">
                  Becoming Me
                </h2>
                <p className="text-xs uppercase tracking-[0.16em] text-stone-400">
                  A short autobiography
                </p>
                <p className="text-sm leading-relaxed text-stone-300">
                  <em>Becoming Me</em> is a window into Devon&apos;s own path —
                  from early awakenings and inner battles to the clarity of
                  realizing his purpose. It&apos;s intimate, honest, and written
                  for anyone walking their own path of self-discovery and
                  transformation.
                </p>
                <Link
                  href="https://www.amazon.com/Becoming-Me-autobiography-Devon-Gilliam-ebook/dp/B0DTJK61LW/ref=sr_1_2?dib=eyJ2IjoiMSJ9.VhnzEfHHKN09D9pK9Cf6gUfGqkh1Tk4liYS510jw6as.azmOOSwpvzq7FYIhzT285JB8pOiAhhqz-wQ-vgyijms&dib_tag=se&qid=1737557394&refinements=p_27%3ADevon+R.+Gilliam&s=books&sr=1-2&text=Devon+R.+Gilliam"
                  target="_blank"
                  className="btn-gold"
                >
                  Buy Becoming Me
                </Link>
              </div>
            </div>
          </HoverCard>
        </motion.section>
      </Container>
    </div>
  );
}
