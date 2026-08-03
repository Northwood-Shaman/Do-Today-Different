import { Container } from "../../components/Container";

export default function UpcomingEventsPage() {
  return (
    <div className="min-h-screen bg-[#0f0e0c] font-['DM_Sans',sans-serif] text-stone-100">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        .font-display { font-family: 'DM Serif Display', serif; }
        .label-tag {
          font-size: 0.68rem; letter-spacing: 0.18em; text-transform: uppercase;
          color: #c8b560; font-weight: 600;
        }
      `}</style>

      <Container className="pb-24 pt-16 sm:pt-20">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
          <p className="label-tag mb-4">Upcoming Events</p>
          <h1 className="font-display text-4xl text-stone-50 sm:text-5xl md:text-6xl">
            What&apos;s Coming Up
          </h1>
          <p className="mt-8 text-base leading-relaxed text-stone-400 sm:text-lg">
            There are currently no scheduled upcoming events.
          </p>
          <p className="mt-3 text-sm text-stone-500">
            Check back soon — more is on the way.
          </p>
        </div>
      </Container>
    </div>
  );
}
