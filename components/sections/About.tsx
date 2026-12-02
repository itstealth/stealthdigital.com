"use client";

import { ArrowUpRight, BarChart3, Headphones, Sprout, UsersRound } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import TextBlockAnimation from "@/components/ui/text-block-animation";

/**
 * About — "Better Growth Starts With the Right Partner" section.
 * Placed on the home page (and reusable elsewhere). Two-column layout:
 * the strategic pitch on the left, key differentiators on the right.
 */
export function About() {
  const differentiators = [
    {
      icon: Headphones,
      title: "We listen first",
      description:
        "Every engagement starts with deep discovery — your goals, your audience, your constraints. We don't sell packages, we design solutions.",
    },
    {
      icon: BarChart3,
      title: "We measure what matters",
      description:
        "Rankings and traffic are vanity. We track conversions, leads, revenue, and ROI — the numbers that pay your bills.",
    },
    {
      icon: UsersRound,
      title: "We move as one team",
      description:
        "SEO, performance media, social, web, design — integrated under a single strategy. No silos, no finger-pointing between departments.",
    },
    {
      icon: Sprout,
      title: "We build for the long game",
      description:
        "Quick wins matter, but compounding growth matters more. We optimise for sustainable results, not quarterly vanity spikes.",
    },
  ];

  const [animatedItems, setAnimatedItems] = useState([{ key: 0, index: 0 }]);
  const [activeItemKey, setActiveItemKey] = useState(0);

  useEffect(() => {
    let key = 1;
    let nextIndex = 1;
    const timer = window.setInterval(() => {
      const incoming = { key: key++, index: nextIndex };
      nextIndex = (nextIndex + 1) % differentiators.length;
      setAnimatedItems((items) => [incoming, ...items].slice(0, differentiators.length));
      setActiveItemKey(incoming.key);
    }, 1100);

    return () => window.clearInterval(timer);
  }, [differentiators.length]);

  return (
    <section className="relative py-20 md:py-28 bg-ink-950">
      <div className="container-fluid">
        <div className="grid gap-12 md:gap-20 md:grid-cols-12">
          {/* Left: headline + body */}
          <Reveal variant="up" className="md:col-span-7">
            <div className="font-mono section-label-size uppercase tracking-[0.3em] text-accent mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-accent" />
              [About Stealth Digital]
            </div>
            <TextBlockAnimation blockColor="#FFD60A">
              <h2 className="font-display text-[9vw] md:text-[6vw] font-bold leading-[0.95] tracking-[-0.04em] text-cream">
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

          {/* Right: looping list with incoming items that push older items down */}
          <section
            aria-labelledby="about-approach-heading"
            className="min-w-0 self-start rounded-[1.75rem] border border-cream/10 bg-gradient-to-b from-cream/[0.05] to-cream/[0.015] p-3 sm:p-4 md:col-span-5"
          >
            <div className="flex items-center gap-4 px-2 pb-4 pt-2 sm:px-3">
              <h3
                id="about-approach-heading"
                className="section-label-size shrink-0 font-mono font-semibold uppercase tracking-[0.15em] text-cream"
              >
                How we work
              </h3>
              <span aria-hidden="true" className="h-px flex-1 bg-cream/10" />
            </div>
            <div className="relative h-[575px] overflow-hidden rounded-2xl sm:h-[555px] md:h-[565px]">
              <div className="flex flex-col gap-3">
                <AnimatePresence initial={false}>
                  {animatedItems.map((item) => {
                    const d = differentiators[item.index];
                    const Icon = d.icon;
                    const isActive = item.key === activeItemKey;

                    return (
                      <motion.article
                        key={item.key}
                        layout
                        initial={{ opacity: 0, scale: 0.88, y: -24 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.82, y: 32 }}
                        transition={{ type: "spring", stiffness: 320, damping: 30 }}
                        onMouseEnter={() => setActiveItemKey(item.key)}
                        className={`relative overflow-hidden rounded-2xl border px-4 py-4 transition-colors duration-500 sm:p-5 ${
                          isActive
                            ? "border-accent/45 bg-ink-950"
                            : "border-cream/10 bg-ink-950/60 hover:border-cream/25"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="about-active-indicator"
                            className="absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-accent"
                            transition={{ type: "spring", stiffness: 380, damping: 34 }}
                          />
                        )}
                        <motion.div
                          aria-hidden="true"
                          initial={false}
                          animate={{ opacity: isActive ? 1 : 0 }}
                          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/[0.13] via-accent/[0.04] to-transparent"
                        />
                        <div className="relative grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 sm:gap-4">
                          <motion.div
                            initial={false}
                            animate={{
                              backgroundColor: isActive ? "rgba(255,214,10,0.16)" : "rgba(255,255,255,0.04)",
                              borderColor: isActive ? "rgba(255,214,10,0.32)" : "rgba(255,255,255,0.08)",
                              color: isActive ? "#FFD60A" : "rgba(255,255,255,0.56)",
                              scale: isActive ? 1 : 0.96,
                            }}
                            transition={{ duration: 0.35 }}
                            className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl border sm:size-11"
                          >
                            <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
                          </motion.div>
                          <div className="min-w-0 flex-1">
                            <h4 className="font-display text-lg font-bold leading-tight tracking-tight text-cream md:text-xl">
                              {d.title}
                            </h4>
                            <p className="mt-2 text-sm leading-relaxed text-cream/75 md:text-[15px]">
                              {d.description}
                            </p>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-b from-transparent to-ink-950"
              />
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
