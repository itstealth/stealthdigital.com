"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Fragment, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import StackingCards, { StackingCardItem } from "@/components/ui/stacking-cards";
import { CASE_STUDIES } from "@/data/caseStudies";
import styles from "./FeaturedWork.module.css";

export function FeaturedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    const measure = () => section.style.setProperty("--work-heading-height", `${heading.offsetHeight}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="work" className="relative bg-paper py-16 text-ink-950 md:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.04] mix-blend-multiply" />
      <StackingCards totalCards={CASE_STUDIES.length} className={styles.stack}>
        <div ref={headingRef} className={`${styles.heading} bg-paper`}>
          <div className="mx-auto flex w-[calc(100%-2rem)] max-w-6xl flex-col gap-3 border-b border-black/15 pb-5 md:flex-row md:items-end md:justify-between md:gap-8 md:pb-6">
            <h2 className="font-display text-[clamp(3.75rem,9vw,8rem)] font-bold leading-[0.92] tracking-[-0.06em]">
              Work
            </h2>
            <p className="max-w-xs text-base leading-relaxed text-ink-950/70 md:text-right">
              Recent case studies across education, D2C, and B2B.
            </p>
          </div>
        </div>

        {CASE_STUDIES.map((study, index) => (
          <Fragment key={study.slug}>
            <StackingCardItem
              index={index}
              topPosition="var(--work-card-offset, 0px)"
              className={styles.item}
            >
              <article className="mx-auto grid w-[calc(100%-2rem)] max-w-6xl overflow-hidden rounded-2xl border border-black/10 bg-ink-900 shadow-[0_14px_36px_rgba(0,0,0,0.14)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <div className="relative aspect-[16/10] overflow-hidden bg-white md:aspect-auto">
                  <Image
                    src={study.image}
                    alt={study.client}
                    fill
                    sizes="(min-width: 1152px) 520px, (min-width: 768px) 45vw, 100vw"
                    className={study.containImage ? "object-contain p-6 md:p-10" : "object-cover"}
                  />
                </div>
                <div className="flex min-w-0 flex-col items-start px-5 py-7 sm:px-7 lg:px-10 lg:py-9">
                  <p className="font-mono text-xs uppercase tracking-wider text-cream/70">
                    {study.client} <span aria-hidden="true" className="text-accent">·</span> {study.industry}
                  </p>
                  <p className="mt-5 text-[clamp(2rem,3.6vw,3.5rem)] font-bold leading-[1.04] tracking-tight text-accent">
                    {study.outcome}
                  </p>
                  <div className="mt-5 w-full border-t border-white/15 pt-5">
                    <h3 className="text-xl font-semibold leading-tight text-cream lg:text-2xl">{study.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream/75 lg:text-base">{study.preview}</p>
                  </div>

                  <Dialog>
                    <DialogTrigger
                      type="button"
                      aria-label={`View case study for ${study.client}`}
                      className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-black transition-colors hover:bg-accent-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      View case study <ArrowUpRight aria-hidden="true" className="size-4" />
                    </DialogTrigger>
                    <DialogContent showCloseButton className="max-h-[calc(100dvh-1.5rem)] max-w-2xl overflow-y-auto p-5 sm:max-h-[calc(100dvh-3rem)] sm:p-9">
                      <p className="pr-10 font-mono text-xs uppercase tracking-wider text-accent">{study.client}</p>
                      <DialogTitle className="mt-3 pr-8 text-2xl font-bold leading-tight sm:text-3xl">{study.title}</DialogTitle>
                      <DialogDescription className="mt-4 text-sm leading-relaxed text-cream/80 sm:text-base">
                        {study.summary}
                      </DialogDescription>
                      <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-5">
                        {study.metrics.map((metric) => (
                          <div key={metric.label}>
                            <dt className="text-sm text-cream/75">{metric.label}</dt>
                            <dd className="mt-1 text-xl font-semibold text-accent">{metric.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </DialogContent>
                  </Dialog>
                </div>
              </article>
            </StackingCardItem>
            {index < CASE_STUDIES.length - 1 && <div aria-hidden="true" className={styles.spacer} />}
          </Fragment>
        ))}
      </StackingCards>
    </section>
  );
}
