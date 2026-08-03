"use client";

import Link from "next/link";
import { Container } from "../../../../components/Container";

// Stripe Payment Link checkout URLs — the public "https://buy.stripe.com/…"
// links (NOT the plink_ IDs, which are only used by the webhook). Copy each from
// Stripe Dashboard → Payment Links → click the link → copy its URL.
const CHECKOUT_COURSE_MATERIAL =
  "https://buy.stripe.com/14A14n3QpfKB7iCd198bS01";
const CHECKOUT_COURSE_PLUS_COACHING =
  "https://buy.stripe.com/8x28wP72BgOF6ey8KT8bS02";

export default function EnrollPage() {
  return (
    <div className="min-h-screen bg-[#0f0e0c] text-stone-100 font-['DM_Sans',sans-serif]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
        .font-display { font-family: 'DM Serif Display', serif; }
        .btn-gold {
          display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
          background: #c8b560; color: #0f0e0c; font-weight: 600;
          font-size: 0.8125rem; letter-spacing: 0.04em;
          padding: 0.7rem 1.5rem; border-radius: 2px;
          transition: background 0.15s, transform 0.15s; cursor: pointer;
        }
        .btn-gold:hover { background: #d9c96e; transform: translateY(-1px); }
        .btn-outline-gold {
          display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
          border: 1px solid #a8956a; color: #c8b560; font-weight: 600;
          font-size: 0.8125rem; letter-spacing: 0.04em;
          padding: 0.7rem 1.5rem; border-radius: 2px;
          transition: background 0.15s, color 0.15s, transform 0.15s; cursor: pointer;
        }
        .btn-outline-gold:hover { background: rgba(200,181,96,0.10); color: #d9c96e; transform: translateY(-1px); }
        .label-tag { font-size: 0.68rem; letter-spacing: 0.18em; text-transform: uppercase; color: #c8b560; font-weight: 600; }
      `}</style>

      <Container className="pb-24 pt-12">

        {/* ─── HEADER ─── */}
        <section className="mx-auto mb-10 max-w-3xl text-center">
          <p className="label-tag mb-3">Grounded Awakening</p>
          <h1 className="font-display text-4xl text-stone-50 sm:text-5xl">
            Choose Your Access
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-400">
            Pick the path that&apos;s right for you. Both options give you instant
            access to the private Skool group and all six modules.
          </p>
        </section>

        {/* ─── TIERS ─── */}
        <section className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2 md:items-start">

          {/* Tier 1 — Course Material */}
          <div
            className="flex h-full flex-col rounded"
            style={{
              border: "1px solid #2a2824",
              background: "#161410",
              padding: "2rem",
            }}
          >
            <div className="space-y-1">
              <h2 className="font-display text-2xl text-stone-50">
                Course Material
              </h2>
              <p className="text-xs uppercase tracking-[0.14em] text-stone-400">
                6 Modules
              </p>
            </div>

            <p
              className="mt-5 font-display text-5xl"
              style={{ color: "#c8b560" }}
            >
              $597
            </p>

            <p className="mt-5 flex-1 text-sm leading-relaxed text-stone-300">
              Instant access to the private Skool group and all six modules.
            </p>

            <a
              href={CHECKOUT_COURSE_MATERIAL}
              className="btn-outline-gold mt-7 w-full"
            >
              Buy Course Material
            </a>
          </div>

          {/* Tier 2 — Course Material + Coaching (featured) */}
          <div
            className="relative flex h-full flex-col rounded"
            style={{
              border: "1px solid #c8b560",
              background: "linear-gradient(160deg, #1b1810 0%, #161410 60%)",
              boxShadow:
                "0 0 0 1px rgba(200,181,96,0.25), 0 14px 40px -18px rgba(200,181,96,0.45)",
              padding: "2rem",
            }}
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span
                className="rounded-full px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em]"
                style={{ background: "#c8b560", color: "#0f0e0c" }}
              >
                Best Value
              </span>
            </div>

            <div className="space-y-1">
              <h2 className="font-display text-2xl text-stone-50">
                Course Material + Coaching
              </h2>
              <p className="text-xs uppercase tracking-[0.14em] text-stone-400">
                6 Modules + 6 Integration Calls
              </p>
            </div>

            {/* Price graphic: value crossed out -> actual price */}
            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-2xl text-stone-500 line-through decoration-stone-500/70">
                $1,497 value
              </span>
            </div>
            <p
              className="mt-1 font-display text-5xl"
              style={{ color: "#d9c96e" }}
            >
              only $1,197
            </p>

            <p className="mt-5 flex-1 text-sm leading-relaxed text-stone-300">
              Instant access to the private Skool group and all six modules, plus
              six private 1-hour integration calls for each module.
            </p>

            <a
              href={CHECKOUT_COURSE_PLUS_COACHING}
              className="btn-gold mt-7 w-full"
            >
              Buy Course Material + Coaching Package
            </a>
          </div>
        </section>

        {/* ─── REASSURANCE / BACK LINK ─── */}
        <section className="mx-auto mt-12 max-w-3xl text-center">
          <p className="text-sm text-stone-400">
            Not sure yet?{" "}
            <Link
              href="https://calendly.com/devonrileygilliam/discovery-call"
              target="_blank"
              className="font-medium"
              style={{ color: "#c8b560" }}
            >
              Book a free clarity call
            </Link>{" "}
            or{" "}
            <Link
              href="/courses/grounded-awakening"
              className="font-medium"
              style={{ color: "#c8b560" }}
            >
              revisit the course details
            </Link>
            .
          </p>
        </section>

      </Container>
    </div>
  );
}
