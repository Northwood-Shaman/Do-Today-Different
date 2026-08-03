"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Tornado, Sprout, Eye, Sunrise, Clock, Play, Pause } from "lucide-react";
import { Container } from "../../../components/Container";

const CALENDLY = "https://calendly.com/devonrileygilliam/discovery-call";
const ENROLL = "/courses/grounded-awakening/enroll";

type HoverCardProps = {
  className?: string;
  children: React.ReactNode;
};

function HoverCard({ className = "", children }: HoverCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-20, 20], [6, -6]);
  const rotateY = useTransform(x, [-20, 20], [-6, 6]);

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

function VideoAd() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-sm border border-[#2a2824] bg-black">
      <div className="relative w-full" style={{ aspectRatio: "4/5" }}>
        <video
          ref={videoRef}
          src="/grounded-awakening-ad.mp4"
          poster="/thumbnail1.png"
          playsInline
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
          className={`absolute inset-0 flex cursor-pointer items-center justify-center transition-opacity ${
            playing ? "opacity-0 hover:opacity-100" : "opacity-100"
          }`}
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/55 text-stone-100 backdrop-blur transition hover:bg-black/75">
            {playing ? <Pause size={26} /> : <Play size={26} className="ml-1" />}
          </span>
        </button>
      </div>
    </div>
  );
}

const MODULES = [
  { title: "What Is A Spiritual Awakening, & Who Is It That Awakens?", duration: "1:11:47" },
  { title: "The Dark Night of The Soul", duration: "53:39" },
  { title: "The Symptoms of Spiritual Awakening", duration: "1:08:18" },
  { title: "Developing Spiritual Practices", duration: "1:23:46" },
  { title: "Seeing Everything as The Path to Awakening", duration: "1:00:36" },
  { title: "The Importance of Spiritual Community", duration: "34:56" },
];

const QUALIFIERS = [
  {
    icon: Tornado,
    text: "You're experiencing an intense spiritual awakening and feel “crazy,” or like you're “losing your mind.”",
  },
  {
    icon: Sprout,
    text: "You're established in your awakening and are looking for deeper ground and clarity.",
  },
  {
    icon: Eye,
    text: "You're looking to expand your understanding of what is entailed in true spiritual awakenings.",
  },
  {
    icon: Sunrise,
    text: "You're interested in being prepared for a spiritual awakening, may it happen to you.",
  },
];

const TESTIMONIALS = [
  {
    name: "Shachi",
    quote:
      "I found you on this random live stream called “join if you like the vibe.” Your presence in my life, introduced through a random live stream, has been nothing short of transformative. The spiritual sessions you offered were a lifeline, providing profound insights into my emotional struggles and guiding me toward a new perspective. Your content, from YouTube videos to spiritual awakening sessions, has had a profound impact on my life. The community you've created is more than just a group; it's a place where I've found comfort, support, and genuine connections. You've unknowingly saved my life, and for that, I'm eternally grateful.",
  },
  {
    name: "Gregory Penney",
    quote:
      "A spiritual awakening is a powerful process that can completely uproot your life and leave you walking through the world with a new set of eyes. For me, one of the hardest parts afterward was finding like-minded individuals who truly understood that experience. Devon is absolutely one of those people. He's not only a great teacher but someone who has cultivated a depth of wisdom that many spend a lifetime searching for. I have nothing but love and respect for him, and I'm grateful for the guidance he's shared through this course.",
  },
  {
    name: "Ginny",
    quote:
      "The experience in these classes were met with such love and open-mindedness. I felt at such peace and got to connect more within myself and could express that with no anchor pressure in the back of my mind. He is one of the best and loveliest people I've ever got the pleasure of interacting with. He's knowledgeable, kindhearted, and experienced.",
  },
  {
    name: "Sonya",
    quote:
      "Attending the Spiritual Awakening course was so good for my soul! Devon has become a trusted friend of mine and he has a beautiful way of translating our spiritual experiences into something we can comprehend and give us guidance and tools to use in our lives moving forward. A very welcoming soul himself, I HIGHLY recommend working with Devon. You are guaranteed to learn something about yourself and perhaps heal a part of you along the way. Great work as ever my friend.",
  },
  {
    name: "Rob",
    quote:
      "Prior to working with Devon, I honestly thought I might be losing my mind. The material he shared on spiritual awakening felt real and down-to-earth. Overall, it just helped me feel that what I was experiencing was normal. The class was very helpful during such a disorienting time.",
  },
  {
    name: "Don",
    quote:
      "Devon's spiritual awakening course is a must-try for anyone on a path of introspection and self-actualization. The sessions are thought-provoking and personal, with a flexible structure that encourages questions and open conversation. After participating, I found myself much more immersed in spirituality on a daily basis, integrating practices like yoga and meditation and adopting a mindset that has allowed me to better understand myself and the world around me. A fantastic course, run by a fantastic dude.",
  },
  {
    name: "Meranda",
    quote:
      "Sometimes someone will just say what needed to be said seemingly randomly, just when most receptive to it. That's what happened for me in one of the courses Devon taught me recently. It was just what I needed to hear at the time, related to what I was going through; had me weeping through it and helped release some blockage to let the healing break through a bit more.",
  },
];

export default function GroundedAwakeningPage() {
  return (
    <div className="min-h-screen bg-[#0f0e0c] text-stone-100 font-['DM_Sans',sans-serif]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
        .font-display { font-family: 'DM Serif Display', serif; }
        .btn-gold {
          display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
          background: #c8b560; color: #0f0e0c; font-weight: 600;
          font-size: 0.8125rem; letter-spacing: 0.04em;
          padding: 0.7rem 1.6rem; border-radius: 2px;
          transition: background 0.15s, transform 0.15s;
        }
        .btn-gold:hover { background: #d9c96e; transform: translateY(-1px); }
        .btn-outline-gold {
          display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
          border: 1px solid #a8956a; color: #c8b560; font-weight: 600;
          font-size: 0.8125rem; letter-spacing: 0.04em;
          padding: 0.65rem 1.55rem; border-radius: 2px;
          transition: background 0.15s, color 0.15s, transform 0.15s;
        }
        .btn-outline-gold:hover { background: rgba(200,181,96,0.10); color: #d9c96e; transform: translateY(-1px); }
        .card-dark { border: 1px solid #2a2824; background: #161410; border-radius: 4px; padding: 1.75rem; }
        .label-tag { font-size: 0.68rem; letter-spacing: 0.18em; text-transform: uppercase; color: #c8b560; font-weight: 600; }
      `}</style>

      <Container className="space-y-16 pb-24 pt-10">

        {/* ─── 0. BRAND BANNER ─── */}
        <section className="mx-auto max-w-5xl">
          <div className="relative w-full overflow-hidden rounded-sm border border-[#2a2824]">
            <div className="relative w-full" style={{ aspectRatio: "2 / 1" }}>
              <Image
                src="/444.png"
                alt="Grounded Awakening"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </section>

        {/* ─── 1. HERO ─── */}
        <section className="mx-auto max-w-4xl">
          <div className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-5 text-center md:text-left">
              <p className="label-tag">A Grounded Spiritual Awakening Course</p>
              <h1 className="font-display text-5xl leading-[0.95] text-stone-50 sm:text-6xl">
                Grounded
                <br />
                <span style={{ color: "#c8b560" }}>Awakening</span>
              </h1>
              <p className="mx-auto max-w-md text-base leading-relaxed text-stone-300 md:mx-0">
                A spiritual awakening is one of the most intense experiences a
                human being can go through. This course is your compass &mdash;
                authentic, grounded guidance to help you find your footing and
                stay rooted through the process.
              </p>
            </div>

            <VideoAd />
          </div>
        </section>

        {/* ─── 2. THE HOOK ─── */}
        <section className="mx-auto max-w-3xl">
          <div className="card-dark space-y-4 text-sm leading-relaxed text-stone-300">
            <p>
              A spiritual awakening is one of the most intense experiences a
              human being can go through, and having the proper tools and
              support system to stay grounded is absolutely critical.
            </p>
            <p>
              When we go through a genuine spiritual awakening, our entire life
              can feel like it&apos;s been flipped upside down. And in such a
              vulnerable state, it&apos;s all too easy to deviate into dangerous
              territory&mdash;both physically and psychologically.
            </p>
            <p
              className="font-display text-2xl text-stone-50"
              style={{ borderLeft: "2px solid #c8b560", paddingLeft: "1rem" }}
            >
              This course is your compass.
            </p>
          </div>
        </section>

        {/* ─── 3. IS THIS FOR YOU ─── */}
        <section className="mx-auto max-w-3xl">
          <div className="mb-7 text-center">
            <p className="label-tag mb-2">Is This For You?</p>
            <h2 className="font-display text-3xl text-stone-50">
              This course is for you if&hellip;
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {QUALIFIERS.map((q, i) => {
              const Icon = q.icon;
              return (
                <div key={i} className="card-dark flex items-start gap-4">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c8b560]/30"
                    style={{ background: "rgba(200,181,96,0.06)" }}
                  >
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={1.5}
                      style={{ color: "#c8b560" }}
                    />
                  </span>
                  <p className="text-sm leading-relaxed text-stone-300">{q.text}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-center text-base text-stone-200">
            If any of these resonate, then this course is for you.
          </p>
        </section>

        {/* ─── 4. WHAT YOU'LL LEARN ─── */}
        <section className="mx-auto max-w-3xl">
          <div className="card-dark space-y-4">
            <p className="label-tag">The Intention</p>
            <div className="space-y-4 text-sm leading-relaxed text-stone-300">
              <p>
                Through this course, you will learn about the most important
                principles in the spiritual awakening process. The main
                intention is to allow you, an awakening soul, to get your
                footing.
              </p>
              <p>
                It will shed light on the often disorienting nature of a
                spiritual awakening, keep you on track, put a face to the
                otherwise chaotic experiences one goes through during an
                awakening, and give you the necessary tools to make the most of
                this life-transforming process.
              </p>
              <p>
                Spiritual awakening is no joke. In a world oversaturated with
                new-age fluff, this course cuts through the nonsense and gets to
                the reality of the situation.
              </p>
              <p
                className="font-display text-xl text-stone-50"
                style={{
                  borderLeft: "2px solid #c8b560",
                  paddingLeft: "1rem",
                  fontStyle: "italic",
                }}
              >
                This course isn&apos;t about crystals, tarot cards, and repeating
                affirmations. This course is about authentic, grounded
                transformation.
              </p>
            </div>
          </div>
        </section>

        {/* ─── 5. WHAT'S INSIDE (VALUE STACK) ─── */}
        <section className="mx-auto max-w-3xl">
          <div className="mb-7 text-center">
            <p className="label-tag mb-2">What&apos;s Inside</p>
            <h2 className="font-display text-3xl text-stone-50 sm:text-4xl">
              Over 6 hours of teaching, in 6 modules
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-stone-400">
              Taught by someone with nearly a decade of experience in this
              field&mdash;broken down into six focused modules.
            </p>
          </div>

          <div className="space-y-3">
            {MODULES.map((m, i) => (
              <div key={i} className="card-dark flex items-center gap-4">
                <span
                  className="font-display text-3xl leading-none"
                  style={{ color: "#c8b560" }}
                >
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-medium text-stone-100 sm:text-base">
                    {m.title}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-stone-400">
                    <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{m.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Integration calls callout */}
          <div
            className="mt-5 card-dark"
            style={{ background: "linear-gradient(135deg, #161410 55%, #1a1520)" }}
          >
            <p className="label-tag mb-2">Plus</p>
            <p className="text-sm leading-relaxed text-stone-200">
              <span className="font-medium text-stone-50">
                6 complimentary integration calls
              </span>{" "}
              with me personally, tailored to each module in the course.
            </p>
          </div>

          <p className="mt-6 text-center text-sm leading-relaxed text-stone-300">
            Going through this course, you will cultivate all the necessary
            resources needed to find your ground, connect fully to The Divine,
            and integrate it into your everyday life moving forward.
          </p>

          <div className="mt-7 text-center">
            <Link href={ENROLL} className="btn-gold">
              Gain Access
            </Link>
          </div>
        </section>

        {/* ─── 6. TESTIMONIALS ─── */}
        <section className="mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <p className="label-tag mb-2">Testimonials</p>
            <h2 className="font-display text-3xl text-stone-50 sm:text-4xl">
              Not sure about me or this course?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-stone-400">
              Here are some words from people just like you who went through this
              very same process with me.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {TESTIMONIALS.map((t, i) => {
              // Odd count leaves the final card alone in the left column — on
              // desktop, span it across both columns and center at one-column width.
              const isLoneLast =
                i === TESTIMONIALS.length - 1 && TESTIMONIALS.length % 2 === 1;
              return (
              <div
                key={t.name}
                className={`card-dark relative overflow-hidden${
                  isLoneLast
                    ? " md:col-span-2 md:mx-auto md:w-[calc(50%-0.5rem)]"
                    : ""
                }`}
              >
                <div
                  className="pointer-events-none absolute -top-2 left-3 select-none font-display text-7xl leading-none"
                  style={{ color: "#c8b560", opacity: 0.1 }}
                >
                  &ldquo;
                </div>
                <p className="relative z-10 text-sm leading-relaxed text-stone-300">
                  {t.quote}
                </p>
                <p
                  className="relative z-10 mt-4 text-sm font-semibold"
                  style={{ color: "#c8b560" }}
                >
                  &mdash; {t.name}
                </p>
              </div>
              );
            })}
          </div>
        </section>

        {/* ─── 7. FINAL CTA ─── */}
        <section className="mx-auto max-w-3xl">
          <HoverCard>
            <div className="card-dark flex flex-col items-center space-y-5 text-center">
              <p className="label-tag">Still On The Fence?</p>
              <h2 className="font-display text-3xl text-stone-50 sm:text-4xl">
                I&apos;m excited to join you in this process
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-stone-300">
                If you&apos;re still not completely confident, you can book a free
                clarity call with me to make sure you know you&apos;re making the
                right decision. Otherwise, I can&apos;t wait to see you inside.
              </p>
              <div className="flex flex-col items-center gap-3 sm:flex-row">
                <Link href={ENROLL} className="btn-gold w-full sm:w-auto">
                  Gain access now
                </Link>
                <Link
                  href={CALENDLY}
                  target="_blank"
                  className="btn-outline-gold w-full sm:w-auto"
                >
                  Book a free clarity call
                </Link>
              </div>
            </div>
          </HoverCard>
        </section>

      </Container>
    </div>
  );
}
