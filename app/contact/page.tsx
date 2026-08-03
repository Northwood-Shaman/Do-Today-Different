"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { Mail, Instagram } from "lucide-react";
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

export default function ContactPage() {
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

      <Container className="pb-24 pt-8">
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mt-8"
        >
          <HoverCard className="mx-auto max-w-2xl">
            <div className="card-dark space-y-7 text-center" style={{ padding: "2.5rem 2rem" }}>
              <div className="space-y-3">
                <p className="label-tag">Get In Touch</p>
                <h1 className="font-display text-4xl text-stone-50 sm:text-5xl">
                  Contact
                </h1>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-stone-400">
                  If you have any questions, concerns, or business inquiries,
                  don&apos;t hesitate to reach out.
                </p>
              </div>

              <div className="space-y-3 text-sm text-stone-300">
                <p>You can send me an email at:</p>
                <Link
                  href="mailto:devongilliamcontact@gmail.com"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#a8956a] px-4 py-2 text-sm font-medium transition-colors"
                  style={{ color: "#c8b560" }}
                >
                  <Mail className="h-4 w-4" />
                  devongilliamcontact@gmail.com
                </Link>
              </div>

              <div className="mx-auto h-px w-16" style={{ background: "#2a2824" }} />

              <div className="space-y-4 text-sm text-stone-300">
                <p>
                  You can also send me a DM on Instagram{" "}
                  <span className="font-medium text-stone-100">
                    @devongilliam.yt
                  </span>
                </p>
                <Link
                  href="https://www.instagram.com/devongilliam.yt/?hl=en"
                  target="_blank"
                  className="btn-gold"
                >
                  <Instagram className="h-4 w-4" />
                  Send me a DM
                </Link>
              </div>
            </div>
          </HoverCard>
        </motion.section>
      </Container>
    </div>
  );
}
