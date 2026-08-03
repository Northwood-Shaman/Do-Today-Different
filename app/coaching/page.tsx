"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Container } from "../../components/Container";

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
    x.set(((e.clientX - rect.left - rect.width / 2) / rect.width) * 40);
    y.set(((e.clientY - rect.top - rect.height / 2) / rect.height) * 40);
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

type Tier = {
  name: string;
  price: string;
  bullets: string[];
  href: string;
  featured?: boolean;
};

const TIERS: Tier[] = [
  {
    name: "Breakthrough Coaching",
    price: "$300",
    bullets: [
      "Two 60-minute calls on a date and time of your choice",
      "Perfect for quick clarity and realignment",
      "Aimed towards immediate results",
    ],
    href: "https://discord.com/channels/1299413373200367778/1299413373670264834/1511706406984614009",
  },
  {
    name: "Immersion Coaching",
    price: "$500",
    bullets: [
      "One 60-minute call per week (4 total)",
      "Excellent for developing a deep, lasting relationship between each other",
      "Helps me tailor this process to you on a much more personal level",
    ],
    href: "https://buy.stripe.com/fZu6oA94AcNW6qYfLH5c409",
    featured: true,
  },
  {
    name: "1-Month Intensive",
    price: "$1800",
    bullets: [
      "60-minute calls every other day for a month (15 total)",
      "Rapid transformation",
      "Gets to the core immediately",
      "Intended for those who are truly ready to level up",
    ],
    href: "https://buy.stripe.com/28E28k0y4eW4dTq1UR5c40a",
  },
];

export default function CoachingPage() {
  useEffect(() => {
    const onScroll = () => {};
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0e0c] text-stone-100 font-['DM_Sans',sans-serif]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
        .font-display { font-family: 'DM Serif Display', serif; }
        .btn-gold {
          display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
          background: #c8b560; color: #0f0e0c; font-weight: 600;
          font-size: 0.8125rem; letter-spacing: 0.04em;
          padding: 0.6rem 1.5rem; border-radius: 2px;
          transition: background 0.15s, transform 0.15s;
        }
        .btn-gold:hover { background: #d9c96e; transform: translateY(-1px); }
        .btn-outline-gold {
          display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
          border: 1px solid #a8956a; color: #c8b560; font-weight: 600;
          font-size: 0.8125rem; letter-spacing: 0.04em;
          padding: 0.6rem 1.5rem; border-radius: 2px;
          transition: background 0.15s, color 0.15s, transform 0.15s;
        }
        .btn-outline-gold:hover { background: rgba(200,181,96,0.10); color: #d9c96e; transform: translateY(-1px); }
        .card-dark { border: 1px solid #2a2824; background: #161410; border-radius: 4px; padding: 1.75rem; }
        .label-tag { font-size: 0.68rem; letter-spacing: 0.18em; text-transform: uppercase; color: #c8b560; font-weight: 600; }
      `}</style>

      <Container className="space-y-10 pb-24 pt-8">

        {/* ─── HERO ─── */}
        <section className="mx-auto max-w-3xl">
          <HoverCard>
            <div className="card-dark flex flex-col gap-6 md:flex-row md:items-center">
              <div className="relative mx-auto w-full max-w-[220px] overflow-hidden rounded-sm border border-[#2a2824] shrink-0">
                <Image
                  src="/devg7.jpeg"
                  alt="Devon Gilliam"
                  width={768}
                  height={1365}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>
              <div className="space-y-3 text-center md:flex-1">
                <p className="label-tag">1-on-1 Coaching</p>
                <h1 className="font-display text-3xl sm:text-4xl text-stone-50 leading-tight">
                  You Can Live<br />the Life You Want
                </h1>
                <p className="text-sm leading-relaxed text-stone-300">
                  No matter what it is&mdash;financial freedom, physical health,
                  spiritual connection, or love&mdash;the pathway there is the
                  exact same: transformation of your self-image.
                </p>
              </div>
            </div>
          </HoverCard>
        </section>

        {/* ─── THE PHILOSOPHY ─── */}
        <section className="mx-auto max-w-3xl">
          <div className="card-dark space-y-4">
            <p className="label-tag">The Work</p>
            <div className="space-y-4 text-sm leading-relaxed text-stone-300">
              <p>
                It turns out that our biggest block is not unfortunate
                circumstances, but rather the way we view ourselves. When you
                change the way you see yourself, your life bends to reflect that
                shift. My job as a self-transformation coach is to walk you
                through this process.
              </p>
              <p>
                Inside my coaching program, we&apos;ll work together to first shed
                light on these limiting self concepts, explore their origin, and
                expose their malleability. And then, looking forward, we&apos;ll
                wire in <span className="text-stone-100 font-medium">new parameters</span>,
                establish an aligned self-image&mdash;one that&apos;s aligned with
                who you&apos;re truly capable of being&mdash;and implement the
                steps to becoming it and living from it in real time.
              </p>
              <p
                className="text-stone-100"
                style={{ borderLeft: "2px solid #c8b560", paddingLeft: "1rem", fontStyle: "italic" }}
              >
                They don&apos;t teach you this stuff in school for a reason&hellip;
                and as someone who&apos;s been on the path of spirituality and
                self-transformation for nearly a decade, and who&apos;s actively
                living the results of this work, my purpose is to help you to do
                the very same thing.
              </p>
            </div>
          </div>
        </section>

        {/* ─── COACHING TIERS ─── */}
        <section className="mx-auto max-w-5xl">
          <div className="mb-7 text-center">
            <p className="label-tag mb-2">Coaching Tiers</p>
            <h2 className="font-display text-3xl text-stone-50">
              Choose your pathway
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3 md:items-start">
            {TIERS.map((tier) => (
              <div
                key={tier.name}
                className="relative flex h-full flex-col rounded md:transition-transform"
                style={
                  tier.featured
                    ? {
                        border: "1px solid #c8b560",
                        background: "linear-gradient(160deg, #1b1810 0%, #161410 60%)",
                        boxShadow: "0 0 0 1px rgba(200,181,96,0.25), 0 14px 40px -18px rgba(200,181,96,0.45)",
                        padding: "1.75rem",
                      }
                    : {
                        border: "1px solid #2a2824",
                        background: "#161410",
                        padding: "1.75rem",
                      }
                }
              >
                {tier.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      className="rounded-full px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em]"
                      style={{ background: "#c8b560", color: "#0f0e0c" }}
                    >
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="space-y-1">
                  <h3 className="font-display text-xl text-stone-50">{tier.name}</h3>
                  <p
                    className="font-display text-3xl"
                    style={{ color: tier.featured ? "#d9c96e" : "#c8b560" }}
                  >
                    {tier.price}
                  </p>
                </div>

                <ul className="mt-5 mb-7 flex-1 space-y-2.5 text-sm text-stone-300">
                  {tier.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="relative pl-5 before:absolute before:left-0 before:top-[0.45rem] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#c8b560]"
                    >
                      {b}
                    </li>
                  ))}
                </ul>

                <Link
                  href={tier.href}
                  target="_blank"
                  className={tier.featured ? "btn-gold w-full" : "btn-outline-gold w-full"}
                >
                  {tier.name}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ─── CLOSING + CLARITY CALL ─── */}
        <section className="mx-auto max-w-3xl">
          <HoverCard>
            <div className="card-dark flex flex-col items-center space-y-4 text-center">
              <p className="label-tag">Not Sure Yet?</p>
              <p className="max-w-xl text-sm leading-relaxed text-stone-300">
                Done sincerely, this process results in serious evolution. One
                that lasts a lifetime. If you&apos;re unclear on if this process
                is right for you, or which coaching tier you&apos;d like to move
                forward with, you can book a completely free 45-minute clarity
                call with me to see if this is something you&apos;re ready for.
              </p>
              <Link
                href="https://calendly.com/devonrileygilliam/discovery-call"
                target="_blank"
                className="btn-gold"
              >
                Book a free 45-minute clarity call
              </Link>
            </div>
          </HoverCard>
        </section>

      </Container>
    </div>
  );
}
