"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Container } from "../components/Container";
import { LatestYouTubeVideo } from "../components/LatestYouTubeVideo";
import { Mail, Instagram } from "lucide-react";

function Rule() {
  return <hr className="border-t border-stone-700/50 my-10 mx-auto max-w-3xl" />;
}

function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`mx-auto max-w-3xl w-full ${className}`}>
      {children}
    </section>
  );
}

function TikTokIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.84 1.55V6.79a4.85 4.85 0 01-1.07-.1z" />
    </svg>
  );
}

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-[#0f0e0c] text-stone-100 font-['DM_Sans',sans-serif]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
        .font-display { font-family: 'DM Serif Display', serif; }
        .btn-gold {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: #c8b560; color: #0f0e0c; font-weight: 600;
          font-size: 0.8125rem; letter-spacing: 0.04em;
          padding: 0.6rem 1.5rem; border-radius: 2px;
          transition: background 0.15s, transform 0.15s;
        }
        .btn-gold:hover { background: #d9c96e; transform: translateY(-1px); }
        .btn-outline {
          display: inline-flex; align-items: center; gap: 0.5rem;
          border: 1px solid #a8956a; color: #c8b560; font-weight: 500;
          font-size: 0.8125rem; letter-spacing: 0.05em;
          padding: 0.55rem 1.4rem; border-radius: 2px;
          transition: background 0.15s, color 0.15s;
        }
        .btn-outline:hover { background: rgba(200,181,96,0.08); color: #d9c96e; }
        .card-dark { border: 1px solid #2a2824; background: #161410; border-radius: 4px; padding: 1.75rem; }
        .label-tag { font-size: 0.68rem; letter-spacing: 0.18em; text-transform: uppercase; color: #c8b560; font-weight: 600; }
        .dir-link { display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 0; border-bottom: 1px solid #2a2824; font-size: 0.9rem; color: #d6cfc4; transition: color 0.15s; }
        .dir-link:hover { color: #c8b560; }
        .dir-link:last-child { border-bottom: none; }
      `}</style>

      {/* ─── 1. HERO TITLE ─── */}
      <div className="w-full pt-10 pb-8 px-6 md:px-10 lg:px-16">
        <div className="max-w-[280px]">
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.92] text-stone-50">
            Do Today<br />
            <span style={{ color: "#c8b560" }}>Different</span>
          </h1>
        </div>
      </div>

      {/* ─── 2. HERO: WELCOME TEXT + PORTRAIT PHOTO ─── */}
      <div className="px-6 md:px-10 lg:px-16 pb-10">
        <div className="mx-auto max-w-3xl">
          <div className="grid grid-cols-[1fr_0.82fr] items-center gap-5 sm:gap-8">
            <p className="text-lg sm:text-xl md:text-2xl text-stone-300 leading-relaxed">
              Welcome! I&apos;m <span className="text-stone-50 font-semibold">Devon Gilliam</span>, a content creator and self-transformation coach.
            </p>
            <div className="relative w-full overflow-hidden rounded-sm" style={{ aspectRatio: "3/4" }}>
              <Image src="/landing2.png" alt="Devon Gilliam" fill className="object-cover object-[center_25%]" priority />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0f0e0c]/25" />
            </div>
          </div>
        </div>
      </div>

      <Container className="pb-24 space-y-0">

        {/* ─── 3. YOUTUBE EMBED ─── */}
        <Section>
          <LatestYouTubeVideo />
        </Section>

        <Rule />

        {/* ─── 5. INSTAGRAM + TIKTOK ─── */}
        <Section>
          <p className="text-base text-stone-300 mb-5">You can also find me on Instagram and TikTok.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="https://www.instagram.com/devongilliam.yt" target="_blank" className="btn-outline">
              <Instagram className="h-4 w-4" /> Instagram
            </Link>
            <Link href="https://www.tiktok.com/@devongilliam" target="_blank" className="btn-outline">
              <TikTokIcon className="h-4 w-4" /> TikTok
            </Link>
          </div>
        </Section>

        <Rule />

        {/* ─── 6. 2×2 PHOTO GRID ─── */}
        <Section>
          <div className="grid grid-cols-2 gap-2">
            {[
              { src: "/devg3.jpeg", pos: "center 45%" },
              { src: "/devnew1.png", pos: "center 25%" },
              { src: "/devnew2.jpeg", pos: "center 25%" },
              { src: "/devg9.jpeg", pos: "center 20%" },
            ].map((p, i) => (
              <div key={i} className="relative overflow-hidden rounded-sm bg-stone-900" style={{ aspectRatio: "1/1" }}>
                <Image src={p.src} alt={`Devon photo ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-700" style={{ objectPosition: p.pos }} />
              </div>
            ))}
          </div>
        </Section>

        <Rule />

        {/* ─── 7. NEWSLETTER ─── */}
        <Section>
          <div className="card-dark">
            <p className="label-tag mb-3">Newsletter</p>
            <div className="flex items-start gap-3 mb-5">
              <Mail className="h-5 w-5 mt-0.5 shrink-0" style={{ color: "#c8b560" }} />
              <p className="text-sm text-stone-300 leading-relaxed">
                Subscribe to my newsletter for weekly empowerment, as well as exclusive early-bird access to upcoming events, content, and offers.
              </p>
            </div>
            <Link href="https://devongilliam.beehiiv.com/" target="_blank" className="btn-gold">Devon&apos;s Newsletter</Link>
          </div>
        </Section>

        <Rule />

        {/* ─── 8. INNER SHIFT SOCIETY ─── */}
        <Section>
          <div className="card-dark" style={{ background: "linear-gradient(135deg, #161410 55%, #1a1520)" }}>
            <p className="label-tag mb-3">Community</p>
            <p className="text-sm text-stone-300 leading-relaxed mb-5">
              Trying to find your tribe? My private community, <span className="text-stone-100 font-medium">Inner Shift Society</span>, is where we&apos;re hiding. Join this completely free community to be welcomed into a tight-knit circle of like-minded people.
            </p>
            <Link href="https://innershiftsociety.carrd.co/" target="_blank" className="btn-gold" style={{ background: "#8b6fc4" }}>
              <Image src="/ISS.png" alt="Inner Shift Society logo" width={20} height={20} className="rounded-full shrink-0" />
              Join the Inner Shift Society
            </Link>
          </div>
        </Section>

        <Rule />

        {/* ─── 9. TWO PHOTOS SIDE BY SIDE ─── */}
        <Section>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative overflow-hidden rounded-sm bg-stone-900" style={{ aspectRatio: "3/4" }}>
              <Image src="/devnew3.jpeg" alt="Devon portrait" fill className="object-cover object-[center_50%]" />
            </div>
            <div className="relative overflow-hidden rounded-sm bg-stone-900" style={{ aspectRatio: "3/4" }}>
              <Image src="/devg7.jpeg" alt="Devon outdoors" fill className="object-cover object-[center_30%]" />
            </div>
          </div>
        </Section>

        <Rule />

        {/* ─── 10. COACHING CTA ─── */}
        <Section>
          <div className="card-dark">
            <p className="label-tag mb-3">1-on-1 Coaching</p>
            <p className="text-sm text-stone-300 leading-relaxed mb-5">
              Interested in working together? I work as a self-transformation coach and would love to help. Check out my coaching program here.
            </p>
            <Link href="/coaching" className="btn-gold">Learn More</Link>
          </div>
        </Section>

        <Rule />

        {/* ─── 10b. SELF-IMAGE SEGMENT ─── */}
        <Section>
          <div className="relative overflow-hidden rounded-sm" style={{ background: "linear-gradient(160deg, #13110e 0%, #1a1710 60%, #161210 100%)", border: "1px solid #2a2824", padding: "2.5rem 2rem" }}>
            {/* Decorative large quote mark */}
            <div className="absolute top-4 left-5 font-display text-8xl leading-none select-none pointer-events-none" style={{ color: "#c8b560", opacity: 0.10 }}>&ldquo;</div>
            <p className="label-tag mb-4 relative z-10">What I Teach</p>
            <h2 className="font-display text-3xl sm:text-4xl text-stone-50 leading-tight mb-6 relative z-10">
              What Is Self-Image, &amp;<br />Why Does It Matter?
            </h2>
            <div className="space-y-4 text-sm text-stone-300 leading-relaxed relative z-10">
              <p>
                A lot of what I teach on my platforms and in my coaching is oriented around transforming one&apos;s <span className="text-stone-100 font-medium">self-image</span>. Self-image is not what you look like, or what you wear, or even what you do. Self-image is who you internally view yourself to be.
              </p>
              <p>
                If you view yourself as unsuccessful, unworthy of love, incapable of achieving great things — your life will unravel in a fashion that is congruent with that self-image. Similarly, if you view yourself as highly capable, successful, confident, worthy of love — your life plays out in a way that resonates with that self-image.
              </p>
              <p className="text-stone-100 font-medium relative" style={{ borderLeft: "2px solid #c8b560", paddingLeft: "1rem", fontStyle: "italic" }}>
                Your life is a reflection of who you are being. Change who you&apos;re being, and you change your life.
              </p>
              <p>
                This is the principle behind what I teach, and is my main goal when working with people as a coach.
              </p>
            </div>
            <div className="mt-6 relative z-10">
              <Link href="/coaching" className="btn-gold">Work With Me</Link>
            </div>
          </div>
        </Section>

        <Rule />

        {/* ─── 11. THURSDAY NIGHT LIVES ─── */}
        <Section>
          <p className="label-tag mb-4">Live on YouTube</p>
          <h2 className="font-display text-3xl text-stone-50 mb-5">Join me live!</h2>
          <div className="relative w-full overflow-hidden rounded-sm bg-stone-900 mb-5" style={{ aspectRatio: "16/9" }}>
            <Image src="/TNL.png" alt="Thursday Night Lives thumbnail" fill className="object-cover object-center" />
            <div className="absolute inset-0 flex items-center justify-center">
             
            </div>
          </div>
          <p className="text-sm text-stone-300 leading-relaxed mb-5">
            I go live on YouTube every <span className="text-stone-100 font-medium">Thursday at 7:00pm EST</span> to hang out, answer questions, and chat about anything that pops up. I&apos;d love to see you there!
          </p>
          <Link href="https://www.youtube.com/@devongilliamyt/streams" target="_blank" className="btn-outline">
            See previous livestreams →
          </Link>
        </Section>

        <Rule />

        {/* ─── 12. ABOUT ─── */}
        <Section>
          <p className="label-tag mb-3">About</p>
          <h2 className="font-display text-3xl sm:text-4xl text-stone-50 mb-6">More about me</h2>
          <div className="space-y-4 text-sm text-stone-300 leading-relaxed">
            <p>
              I&apos;m Devon, a 25-year-old content creator and self-transformation coach. I&apos;ve had a YouTube channel for close to seven years now. I initially spoke about psychedelics, eastern spirituality and mysticism, psychology, and philosophy — all catalyzed by having my first psychedelic experience at sixteen years old. But a little over a year ago, I had another awakening, one that resulted in me realizing with crystal-clear clarity what my purpose is here on earth: to teach spirituality and self-transformation.
            </p>
            <p>
              I went all-in on YouTube and began steadily and consistently teaching about spirituality, manifestation, confidence, self-development, mindset, psychology, and overall wellness. My style is everflowing and shifting — a beautiful constellation of ancient esoteric mysticism and grounded wisdom with practical implications in daily life. I&apos;m both honored and humbled to have found such an aligned purpose in my life, and my goal is to help you do precisely the same thing. Thank you so much for being here. Much love!
            </p>
          </div>

          {/* Offset photo collage */}
          <div className="mt-8 grid grid-cols-3 gap-2 items-end">
            <div className="relative overflow-hidden rounded-sm bg-stone-900 col-span-1" style={{ aspectRatio: "2/3" }}>
              <Image src="/devg5.jpeg" alt="Devon mountains" fill className="object-cover object-[center_25%]" />
            </div>
            <div className="relative overflow-hidden rounded-sm bg-stone-900 col-span-2 -translate-y-4" style={{ aspectRatio: "16/9" }}>
              <Image src="/devg6.jpeg" alt="Devon outdoors" fill className="object-cover object-[center_55%]" />
            </div>
            <div className="relative overflow-hidden rounded-sm bg-stone-900 col-span-2" style={{ aspectRatio: "16/9" }}>
              <Image src="/devg3.jpeg" alt="Devon Sedona" fill className="object-cover object-[center_45%]" />
            </div>
            <div className="relative overflow-hidden rounded-sm bg-stone-900 col-span-1" style={{ aspectRatio: "2/3" }}>
              <Image src="/devg9.jpeg" alt="Devon forest" fill className="object-cover object-[center_20%]" />
            </div>
          </div>
        </Section>

        <Rule />

        {/* ─── 13. QUICK DIRECTORY ─── */}
        <Section>
          <p className="label-tag mb-5">Quick Directory</p>
          <div>
            {[
              { label: "YouTube", href: "https://youtube.com/@devongilliamyt", ext: true },
              { label: "Instagram", href: "https://www.instagram.com/devongilliam.yt", ext: true },
              { label: "TikTok", href: "https://www.tiktok.com/@devongilliam", ext: true },
              { label: "Newsletter", href: "https://devongilliam.beehiiv.com/", ext: true },
              { label: "Upcoming Events", href: "/upcoming-events", ext: false },
              // Grounded Awakening temporarily offline (Aug 2026):
              // { label: "Courses", href: "/courses/grounded-awakening", ext: false },
              { label: "Coaching", href: "/coaching", ext: false },
              { label: "Inner Shift Society", href: "https://innershiftsociety.carrd.co/", ext: true },
              { label: "Contact", href: "/contact", ext: false },
            ].map((item) => (
              <Link key={item.label} href={item.href} target={item.ext ? "_blank" : undefined} className="dir-link">
                <span>{item.label}</span>
                <svg className="h-3.5 w-3.5 opacity-40 group-hover:opacity-100 transition-opacity" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5V8.5" />
                </svg>
              </Link>
            ))}
          </div>
        </Section>
        <Rule />

        {/* ─── 15. EMAIL SIGNUP ─── */}
        <Section>
          <div className="card-dark">
            <p className="label-tag mb-2">Stay in the loop</p>
            <p className="text-sm text-stone-300 mb-5">Sign up to my email list for updates!</p>
            <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 bg-stone-900 border border-stone-700 text-stone-100 placeholder-stone-500 text-sm px-4 py-2.5 rounded-sm focus:outline-none focus:border-[#c8b560] transition-colors"
              />
              <button type="submit" className="btn-gold shrink-0">Submit</button>
            </form>
            {submitted && <p className="mt-3 text-xs" style={{ color: "#c8b560" }}>✓ You&apos;re on the list. Talk soon!</p>}
          </div>
        </Section>

        <Rule />

        {/* ─── 16. FOOTER SOCIALS ─── */}
        <Section>
          <div className="flex flex-wrap justify-center gap-8 py-4">
            <Link href="https://youtube.com/@devongilliamyt" target="_blank" className="flex items-center gap-2 text-xs text-stone-500 hover:text-stone-200 tracking-widest uppercase transition-colors">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              YouTube
            </Link>
            <Link href="https://www.instagram.com/devongilliam.yt" target="_blank" className="flex items-center gap-2 text-xs text-stone-500 hover:text-stone-200 tracking-widest uppercase transition-colors">
              <Instagram className="h-4 w-4" /> Instagram
            </Link>
            <Link href="https://www.tiktok.com/@devongilliam" target="_blank" className="flex items-center gap-2 text-xs text-stone-500 hover:text-stone-200 tracking-widest uppercase transition-colors">
              <TikTokIcon className="h-4 w-4" /> TikTok
            </Link>
          </div>
          <p className="text-center text-xs text-stone-700 mt-2">© {new Date().getFullYear()} Devon Gilliam. All rights reserved.</p>
        </Section>

      </Container>
    </div>
  );
}
