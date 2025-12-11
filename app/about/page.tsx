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

export default function AboutPage() {
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Container className="space-y-10 pb-20">
      

      {/* Top photo collage */}
      <motion.section
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.4 }}
  className="mt-6"
>
  <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
    {/* Big hero image – always visible */}
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-xl md:col-span-2">
      <Image
        src="/devg4.jpeg"
        alt="Devon teaching"
        fill
        sizes="(min-width: 1024px) 640px, 100vw"
        className="object-cover transition-transform duration-700 ease-out hover:scale-105"
      />
    </div>

    {/* Small stacked images – desktop / tablet only */}
    <div className="hidden gap-4 md:grid">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-xl">
        <Image
          src="/devg6.jpeg"
          alt="Devon outdoors"
          fill
          sizes="(min-width: 1024px) 320px, 50vw"
          className="object-cover transition-transform duration-700 ease-out hover:scale-105"
        />
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-xl">
        <Image
          src="/devg5.jpeg"
          alt="Devon in nature"
          fill
          sizes="(min-width: 1024px) 320px, 50vw"
          className="object-cover transition-transform duration-700 ease-out hover:scale-105"
        />
      </div>
    </div>
  </div>
</motion.section>



      {/* Bio text */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-4xl"
      >
        <HoverCard className="rounded-3xl">
          <div className="space-y-4 rounded-3xl border border-slate-300/15 bg-slate-950/90 p-6 sm:p-8">
            <h1 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
              About Devon
            </h1>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-[15px]">
              I’m Devon, a 24-year-old content creator and self-transformation
              coach. I’ve run the YouTube channel Northwood Shaman for close to
              seven years. I initially spoke about psychedelics, eastern
              spirituality and mysticism, psychology, and philosophy. This was
              all catalyzed by having my first psychedelic experience at sixteen
              years old. But a little over a year ago, I had another awakening.
              One that resulted in me realizing with crystal-clear clarity what
              my purpose is here on earth: to teach spirituality and
              self-transformation.
            </p>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-[15px]">
              I went all-in on YouTube and began steadily and consistently
              teaching about spirituality, manifestation, confidence,
              self-development, mindset, psychology, and overall wellness. My
              style is everflowing and shifting, and is a beautiful
              constellation of ancient esoteric mysticism and grounded wisdom
              with practical implications in daily life. I’m both honored and
              humbled to have found such an aligned purpose in my life, and my
              goal is to help you do precisely the same thing. Thank you so much
              for being here. Much love!
            </p>
          </div>
        </HoverCard>
      </motion.section>

      {/* Gallery grid */}
   <motion.section
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  className="mx-auto max-w-5xl"
>


  <div className="grid gap-4 md:grid-cols-3">
    {["devg3.jpeg", "devg8.jpeg", "devg9.jpeg",].map(
      (file) => (
        <div
          key={file}
          className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-xl"
        >
          <Image
            src={`/${file}`}
            alt="Devon gallery"
            fill
            className="object-cover transition-transform duration-700 ease-out hover:scale-105"
          />
        </div>
      )
    )}
  </div>
</motion.section>

    </Container>
  );
}
