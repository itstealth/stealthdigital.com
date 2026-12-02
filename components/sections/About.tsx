"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import TextBlockAnimation from "@/components/ui/text-block-animation";

/**
 * About — "Better Growth Starts With the Right Partner" section.
 * Placed on the home page (and reusable elsewhere). Two-column layout:
 * the strategic pitch on the left, key differentiators on the right.
 */
const differentiators = [
  {
    icon: "/images/about/listening.png",
    tileClass: "bg-violet-100",
    title: "We listen first",
    description:
      "Every engagement starts with deep discovery — your goals, your audience, your constraints. We don't sell packages, we design solutions.",
  },
  {
    icon: "/images/about/analytics.png",
    tileClass: "bg-sky-100",
    title: "We measure what matters",
    description:
      "Rankings and traffic are vanity. We track conversions, leads, revenue, and ROI — the numbers that pay your bills.",
  },
  {
    icon: "/images/about/teamwork.png",
    tileClass: "bg-emerald-100",
    title: "We move as one team",
    description:
      "SEO, performance media, social, web, design — integrated under a single strategy. No silos, no finger-pointing between departments.",
  },
  {
    icon: "/images/about/growth.png",
    tileClass: "bg-amber-100",
    title: "We build for the long game",
    description:
      "Quick wins matter, but compounding growth matters more. We optimise for sustainable results, not quarterly vanity spikes.",
  },
];

export function About() {
  const reduceMotion = useReducedMotion();
  const [firstIndex, setFirstIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setFirstIndex((index) => (index + 1) % differentiators.length);
    }, 1100);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const cards = differentiators.map(
    (_, index) =>
      differentiators[(firstIndex - index + differentiators.length) % differentiators.length],
  );

  return (
    <section className="relative py-20 md:py-28 bg-ink-950">
      <div className="container-fluid">
        <div className="grid gap-12 lg:grid-cols-2 2xl:gap-16">
          {/* Left: headline + body */}
          <Reveal variant="up" className="min-w-0">
            <div className="font-mono section-label-size uppercase tracking-[0.3em] text-accent mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />
              [About Stealth Digital]
            </div>
            <TextBlockAnimation blockColor="#FFD60A">
              <h2 className="font-display text-[48px] font-bold leading-[0.95] tracking-[-0.04em] text-cream">
                Better Growth Starts With the Right Partner
              </h2>
            </TextBlockAnimation>
            <p className="mt-8 text-lg md:text-xl text-cream/70 leading-relaxed max-w-2xl font-sans">
              Growth becomes easier with the right team beside you. We take time
              to understand your goals, provide clear guidance, and build digital
              strategies that support long-term growth — not short-lived spikes.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="/contact-us" variant="primary" size="lg" showArrow magnetic>
                Start a Conversation
              </Button>
              <Link
                href="/our-digital-agency"
                className="group inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.15em] text-cream/70 hover:text-cream transition-colors"
              >
                Learn more about us
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>

          <section
            aria-labelledby="about-approach-heading"
            className="min-w-0 self-start rounded-[1.75rem] border border-cream/10 bg-gradient-to-b from-cream/[0.05] to-cream/[0.015] p-3 sm:p-4"
          >
            <div className="mb-4 flex items-center gap-4 px-2 pt-2 sm:px-3">
              <h3
                id="about-approach-heading"
                className="section-label-size shrink-0 font-mono font-semibold uppercase tracking-[0.15em] text-cream"
              >
                How we work
              </h3>
              <span aria-hidden="true" className="h-px flex-1 bg-cream/15" />
            </div>
            <div className="grid gap-3">
              {cards.map(({ title, description, icon, tileClass }, index) => (
                <motion.article
                  key={title}
                  layout={reduceMotion ? false : "position"}
                  transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-xl border p-4 transition-colors duration-500 sm:gap-[18px] ${
                    index === 0
                      ? "border-accent/45 bg-ink-950 bg-gradient-to-br from-accent/[0.13] via-accent/[0.04] to-transparent"
                      : "border-cream/10 bg-ink-950/60 hover:border-cream/25"
                  }`}
                >
                  <div className={`grid size-[60px] shrink-0 place-items-center rounded-xl ${tileClass}`}>
                    <Image src={icon} alt="" width={44} height={44} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display text-base font-semibold leading-snug text-cream md:text-lg">
                      {title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-cream/75 md:text-[15px]">
                      {description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
