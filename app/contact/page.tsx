"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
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
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Container className="space-y-10 pb-20">
    

      {/* Contact content */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="mt-8"
      >
        <HoverCard className="mx-auto max-w-3xl rounded-3xl">
          <div className="space-y-6 rounded-3xl border border-slate-300/15 bg-slate-950/90 p-6 text-center sm:p-8">
            <h1 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
              Contact
            </h1>
            <p className="text-sm text-slate-200 sm:text-[15px]">
              If you have any questions, concerns, or business inquiries,
              don&apos;t hesitate to reach out.
            </p>

            <div className="space-y-2 text-sm text-slate-200">
              <p>You can send me an email at:</p>
              <Link
                href="mailto:northwoodshamancontact@gmail.com"
                className="inline-flex items-center rounded-full border border-slate-400/50 bg-slate-900/90 px-4 py-2 text-sm font-medium text-emerald-100 hover:border-emerald-200 hover:text-emerald-200"
              >
                northwoodshamancontact@gmail.com
              </Link>
            </div>

            <div className="space-y-3 text-sm text-slate-200">
              <p>
                You can also send me a DM on Instagram{" "}
                <span className="font-medium text-emerald-100">
                  @northwoodshaman
                </span>
                .
              </p>
              <Link
                href="https://www.instagram.com/northwoodshaman/?hl=en"
                target="_blank"
                className="inline-flex items-center rounded-full bg-emerald-300 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-300/40 transition hover:-translate-y-[1px] hover:bg-emerald-200"
              >
                Send me a DM
              </Link>
            </div>
          </div>
        </HoverCard>
      </motion.section>
    </Container>
  );
}
