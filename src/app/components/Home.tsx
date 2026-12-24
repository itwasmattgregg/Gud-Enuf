import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ContactForm } from "./ContactForm";

const worksWith = [
  "Nonprofits, cooperatives, and community organizations",
  "Small businesses and mission-driven founders avoiding VC pressure",
  "Teams tired of rebuilding the same system every two years",
  "Organizations that want a long-term partner, not a vendor",
  "Teams building sustainable, profitable businesses (not chasing unicorn exits)",
];

const doesNotWorkWith = [
  'VC-funded businesses obsessed with "growth at all costs"',
  "Teams with big egos who think they know better than their users",
  'Anyone expecting us to "hustle" or work nights and weekends',
  "Projects that exploit users or communities for profit",
];

const philosophy = [
  {
    number: "01",
    title: "Good enough",
    body: '"Good enough" isn\'t settling — it\'s restraint. It\'s the discipline to stop when something works well and resist complexity that adds no real value.',
  },
  {
    number: "02",
    title: "Built to last",
    body: "We optimize for year five, not launch day. Maintainable code, clear architecture, and honest documentation outlast any sprint cycle.",
  },
  {
    number: "03",
    title: "For people, not profit",
    body: "Technology should strengthen communities and support cooperation — not trap organizations in systems optimized for someone else's growth targets.",
  },
];

export function Home() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-14 md:grid-cols-12 md:gap-8 md:px-8 md:pb-24 md:pt-20 lg:pt-24">
          <div className="md:col-span-8">
            <p className="mb-8 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-primary">
              Minnesota Benefit Corporation
            </p>
            <h1 className="max-w-4xl text-[clamp(2.7rem,9vw,7.25rem)] leading-[0.9] tracking-[-0.045em]">
              Software that's
              <br />
              <span className="italic font-medium">actually</span> gud enuf.
            </h1>
          </div>

          <div className="flex flex-col justify-end md:col-span-4 md:pb-2">
            <p className="text-lg leading-relaxed text-muted-foreground md:text-[1.15rem]">
              We build sustainable software systems designed to reduce complexity, stay maintainable for years, and serve the people who depend on them — not growth targets.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <Link
                to="/services"
                className="group inline-flex items-center justify-between gap-4 border-b border-foreground pb-3 text-lg text-foreground transition-colors hover:text-primary"
              >
                What we do
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="group inline-flex items-center justify-between gap-4 border-b border-border pb-3 text-lg text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              >
                Who we are
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-0">
        <figure>
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=2000&q=80"
            alt="Fountain pen resting on handwritten notes"
            className="h-[46vw] max-h-[560px] min-h-[220px] w-full object-cover object-[center_62%]"
          />
        </figure>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-primary">
            Client fit
          </p>
          <h2 className="text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.95]">
            We're intentionally selective.
          </h2>
        </div>

        <div className="grid gap-14 md:grid-cols-2 md:gap-0">
          <div className="md:pr-12">
            <h3 className="mb-8 text-2xl md:text-3xl">We work with:</h3>
            <ul className="divide-y divide-border border-y border-border">
              {worksWith.map((item) => (
                <li key={item} className="flex gap-4 py-5 text-lg leading-snug">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:border-l md:border-border md:pl-12">
            <h3 className="mb-8 text-2xl md:text-3xl">We don't work with:</h3>
            <ul className="divide-y divide-border border-y border-border">
              {doesNotWorkWith.map((item) => (
                <li key={item} className="flex gap-4 py-5 text-lg leading-snug text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#ebe4d6]">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-primary">
                How we think
              </p>
              <h2 className="text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.95]">
                Our philosophy is simple.
              </h2>
            </div>
          </div>

          <div className="divide-y divide-[#d3cabb] border-y border-[#d3cabb]">
            {philosophy.map((item) => (
              <article
                key={item.number}
                className="grid gap-4 py-10 md:grid-cols-12 md:gap-8 md:py-12"
              >
                <p className="font-display text-3xl text-primary md:col-span-2 md:text-4xl">
                  {item.number}
                </p>
                <h3 className="text-3xl md:col-span-4 md:text-4xl">{item.title}</h3>
                <p className="text-lg leading-relaxed text-muted-foreground md:col-span-6">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1c1916] text-[#f3efe6]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#b7c7b4] md:col-span-4">
            Minnesota Benefit Corporation
          </p>
          <p className="font-display text-[clamp(1.7rem,3.4vw,2.75rem)] leading-[1.2] tracking-[-0.03em] md:col-span-8">
            We are a <strong className="font-semibold">Minnesota Benefit Corporation</strong> — legally committed to considering community impact, worker well-being, and long-term sustainability alongside profit. We reinvest in the communities we're part of.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-primary">
              Start a conversation
            </p>
            <h2 className="text-[clamp(2.4rem,5vw,4rem)] leading-[0.95]">
              Sound like your kind of people?
            </h2>
            <p className="mt-6 max-w-md text-xl leading-relaxed text-muted-foreground">
              If you're nodding along and not rolling your eyes, we should probably talk.
            </p>
          </div>
          <div className="md:col-span-7 md:pt-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
