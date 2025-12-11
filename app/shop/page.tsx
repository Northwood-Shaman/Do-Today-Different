"use client";

import React, { useEffect, useState, useRef } from "react";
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
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Container className="space-y-10 pb-20">
     
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="mt-6 text-center"
      >
        <h1 className="text-3xl font-semibold text-slate-50 sm:text-4xl">
          Shop
        </h1>
        <p className="mt-3 text-sm text-slate-300">
          Books and writings to support your inner journey.
        </p>
      </motion.section>

      {/* Trippy Love */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-5xl"
      >
        <HoverCard className="rounded-3xl">
          <div className="flex flex-col gap-8 rounded-3xl border border-slate-300/15 bg-slate-950/90 p-6 sm:p-8 lg:flex-row">
            <div className="flex flex-1 flex-col items-center justify-center gap-4 lg:flex-row">
              <div className="relative h-64 w-40 overflow-hidden rounded-2xl border border-slate-300/25 bg-slate-900/80">
                {/* front cover */}
                <Image
                  src="/TLfront.jpg"
                  alt="Trippy Love front cover"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-64 w-40 overflow-hidden rounded-2xl border border-slate-300/20 bg-slate-900/80">
                {/* back cover */}
                <Image
                  src="/TLback.jpg"
                  alt="Trippy Love back cover"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
                       <div className="flex flex-1 flex-row flex-wrap items-center justify-center gap-4">

              <h2 className="text-xl font-semibold text-slate-50">
                Trippy Love
              </h2>
                           <p className="text-xs tracking-[0.12em] text-slate-300">
                A collection of talks on psychedelics, spirituality, &amp; the
                mystery of existence
              </p>

              <p className="text-sm leading-relaxed text-slate-200">
                A heartfelt exploration of altered states, mystical insight, and
                the tender, human questions that arise when we open ourselves to
                something bigger. <em>Trippy Love</em> gathers Devon&apos;s
                reflections on psychedelics, eastern spirituality, philosophy,
                and the raw vulnerability of being alive.
              </p>
              <Link
                href="https://www.amazon.com/Trippy-Love-collection-psychedelics-spirituality/dp/B0DFX6ZXQ5"
                target="_blank"
                className="inline-flex w-fit items-center rounded-full bg-emerald-300 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-300/40 transition hover:-translate-y-[1px] hover:bg-emerald-200"
              >
                Buy Trippy Love
              </Link>
            </div>
          </div>
        </HoverCard>
      </motion.section>

      {/* Becoming Me */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-5xl"
      >
        <HoverCard className="rounded-3xl">
          <div className="flex flex-col gap-8 rounded-3xl border border-slate-300/15 bg-[length:220%_220%] bg-gradient-to-br from-slate-950 via-slate-900 to-purple-950/85 animate-soft-gradient p-6 sm:p-8 lg:flex-row">
            <div className="relative mx-auto h-72 w-52 overflow-hidden rounded-2xl border border-slate-300/25 bg-slate-900/80">
              <Image
                src="/BecomingMe.jpg"
                alt="Becoming Me ebook cover"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-center space-y-4 text-left">
              <h2 className="text-xl font-semibold text-slate-50">
                Becoming Me
              </h2>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                A short autobiography
              </p>
              <p className="text-sm leading-relaxed text-slate-100">
                <em>Becoming Me</em> is a window into Devon&apos;s own path —
                from early awakenings and inner battles to the clarity of
                realizing his purpose. It&apos;s intimate, honest, and written
                for anyone walking their own path of self-discovery and
                transformation.
              </p>
              <Link
  href="https://www.amazon.com/Becoming-Me-autobiography-Devon-Gilliam-ebook/dp/B0DTJK61LW/ref=sr_1_2?dib=eyJ2IjoiMSJ9.VhnzEfHHKN09D9pK9Cf6gUfGqkh1Tk4liYS510jw6as.azmOOSwpvzq7FYIhzT285JB8pOiAhhqz-wQ-vgyijms&dib_tag=se&qid=1737557394&refinements=p_27%3ADevon+R.+Gilliam&s=books&sr=1-2&text=Devon+R.+Gilliam"
  target="_blank"
  className="inline-flex w-fit items-center rounded-full bg-violet-300 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-violet-300/40 transition hover:-translate-y-[1px] hover:bg-violet-200"
>
  Buy Becoming Me
</Link>

            </div>
          </div>
        </HoverCard>
      </motion.section>
    </Container>
  );
}
