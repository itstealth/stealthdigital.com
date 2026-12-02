"use client";

import { Marquee } from "@/components/motion/Marquee";
import { BrandLogo } from "@/components/ui/BrandLogo";
import TextBlockAnimation from "@/components/ui/text-block-animation";
import { SplineScene } from "@/components/ui/splite";
import { Component as SilkBackground } from "@/components/ui/silk-background-animation";
import { Button } from "@/components/ui/Button";
import { CLIENT_LOGOS } from "@/data/clientLogos";

export function Hero() {
  return (
    <section className="relative min-h-screen bg-ink-950 flex flex-col overflow-hidden">
      {/* Animated silk canvas background — sits behind all hero content */}
      <SilkBackground />

      {/* Text left / 3D robot right — headline kept as-is, just left-aligned */}
      <div className="relative z-10 flex-1 w-full max-w-[1500px] mx-auto grid content-start lg:grid-cols-2 items-center lg:items-end gap-y-0 lg:gap-x-10 px-4 md:px-8 pt-32 pb-0">
        {/* Left column — text */}
        <div className="text-left pb-0 lg:pb-24">
          <button className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-ink-950 mb-6 rounded-full px-4 py-1.5 bg-gradient-to-r from-accent-400 via-accent to-accent-600 hover:opacity-90 transition-opacity">
            Dubai | India | Canada
          </button>
          <TextBlockAnimation
            blockColor="#FFD60A"
            animateOnScroll={false}
            delay={0.2}
            duration={0.8}
          >
            <h1 className="font-display text-[10vw] md:text-[8vw] lg:text-[4.5vw] xl:text-[4vw] font-bold leading-[0.9] tracking-[-0.04em] text-cream">
              Your Strategic Partner in Brand Growth and Business Evolution
            </h1>
          </TextBlockAnimation>
          <p className="mt-8 text-lg text-cream/70 font-sans max-w-2xl">
            Let your brand own the spotlight
          </p>

          {/* CTA — jump to the featured-work section */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="/#work" variant="outline" size="lg" magnetic>
              Our Work
            </Button>
          </div>
        </div>

        {/* Right column — interactive 3D robotic scene, anchored to the
            bottom edge of the hero so it reads as standing on the floor
            rather than floating mid-section */}
        <div className="relative w-full h-[50vh] md:h-[60vh] lg:h-[72vh] self-end">
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="absolute inset-x-0 bottom-0 w-full h-full"
          />
        </div>
      </div>

      <div className="group relative z-20 w-full bg-gradient-to-b from-ink-950/50 via-ink-950/90 to-ink-950 pb-8 pt-8 md:pb-12 md:pt-10">
        <div className="mx-auto w-full max-w-[1500px] px-4 md:px-8">
          <div className="flex items-center gap-3 md:gap-4">
            <span aria-hidden="true" className="h-px w-6 shrink-0 bg-accent md:w-8" />
            <h2 className="font-display section-label-size font-semibold tracking-wide text-cream/85">
              Transforming 100+ Brands to Dominate the Next-Gen Era
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
          </div>

          {/* Render the original logo images as light marks with transparent backgrounds. */}
          <svg aria-hidden="true" width="0" height="0" className="absolute">
            <defs>
              <filter id="hero-logo-light-paper" colorInterpolationFilters="sRGB">
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.2126 -0.7152 -0.0722 0 1"
                />
                <feComposite in2="SourceGraphic" operator="in" />
              </filter>
              <filter id="hero-logo-dark-paper" colorInterpolationFilters="sRGB">
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.2126 0.7152 0.0722 0 0"
                />
                <feComponentTransfer>
                  <feFuncA type="linear" slope="1.35" intercept="-0.28" />
                </feComponentTransfer>
              </filter>
            </defs>
          </svg>
          <Marquee speed={34} className="mt-5 md:mt-7">
            {CLIENT_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className={`flex h-16 shrink-0 items-center justify-center px-4 md:h-[72px] md:px-5 ${
                  logo.src === "/images/IG.jpg"
                    ? "[&_img]:[filter:url(#hero-logo-dark-paper)]"
                    : "[&_img]:[filter:url(#hero-logo-light-paper)]"
                }`}
              >
                <BrandLogo logo={logo} size={46} />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
