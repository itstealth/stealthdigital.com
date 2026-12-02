"use client";

import Image from "next/image";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import TextBlockAnimation from "@/components/ui/text-block-animation";

/**
 * Partners and Recognition
 *
 * Editorial masthead on a cream surface, with a dual marquee rolling the
 * partner logos over a blueprint-style grid. Sits between the Testimonials
 * section (light) and the Process section (dark ink-950).
 *
 * The logos are bare — no pill, badge, or oval behind them — so every asset
 * must carry real alpha. Four of the originals (Meta, Shopify, TikTok,
 * Google Partner) arrived as JPEG/WebP with a white background baked in;
 * those were converted to alpha PNGs upstream and live in
 * `public/images/partner-*.png`. Do not swap an original back in here: a
 * baked white box would punch a visible rectangle through the grid.
 *
 * A CSS `mix-blend-multiply` is NOT a substitute. The track runs a
 * `transform` animation, which makes it a stacking context, so a blend mode
 * on a child would blend against an empty backdrop and do nothing.
 */

interface Partner {
  src: string;
  alt: string;
  /** Intrinsic pixel size of the asset, so next/image can reserve space. */
  width: number;
  height: number;
  /**
   * Snapchat ships as a full app tile (yellow ground, white ghost) rather
   * than a bare mark, so it is rendered as a rounded icon instead of being
   * white-stripped like the others.
   */
  tile?: boolean;
}

const PARTNERS: Partner[] = [
  {
    src: "/images/partner-google-analytics.png",
    alt: "Google Analytics",
    width: 720,
    height: 524,
  },
  {
    src: "/images/partner-meta.png",
    alt: "Meta Business Partner",
    width: 710,
    height: 89,
  },
  {
    src: "/images/partner-shopify.png",
    alt: "Shopify Partner",
    width: 532,
    height: 96,
  },
  {
    src: "/images/partner-google.png",
    alt: "Google Partner",
    width: 272,
    height: 193,
  },
  {
    src: "/images/partner-tiktok.png",
    alt: "TikTok Marketing Partner",
    width: 711,
    height: 181,
  },
  {
    src: "/images/partner-snapchat.png",
    alt: "Snapchat",
    width: 512,
    height: 512,
    tile: true,
  },
];

/**
 * Sizing note: the assets span a 1.4:1 to 8:1 aspect range (square-ish marks
 * through long wordmarks), so height alone cannot govern the row — an 8:1
 * wordmark pinned to the same height as a square icon would run ~450px wide.
 * Both a max-height and a max-width are applied and `object-contain` picks
 * whichever binds first. Wordmarks therefore sit shorter than the marks,
 * which is how a real logo wall reads.
 */
function PartnerLogo({ src, alt, width, height, tile }: Partner) {
  const box = tile
    ? "max-h-11 md:max-h-16 max-w-[72px] md:max-w-[104px] rounded-[22%] shadow-[0_2px_10px_rgba(0,0,0,0.10)]"
    : "max-h-9 md:max-h-14 max-w-[180px] md:max-w-[260px]";

  return (
    <div className="flex shrink-0 items-center justify-center px-6 md:px-10">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 768px) 180px, 260px"
        className={`h-auto w-auto object-contain ${box}`}
      />
    </div>
  );
}

export function Awards() {
  return (
    <section className="relative py-20 md:py-28 border-t border-ink-950/10 bg-paper overflow-hidden">
      {/* ── Backdrop: blueprint grid + paper grain ──────────────────────
          Two crossed 1px linear-gradients on a uniform 24px pitch. Every
          line is the same weight and colour on purpose — an earlier pass
          accented every 4th line and that read as an inconsistent grid,
          which is what this section is explicitly not going for.
          The radial mask fades the grid toward the section edges so it
          dissolves instead of stopping dead at the boundary. */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_45%,black_55%,transparent_100%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0,0,0,0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.10) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="absolute inset-0 bg-grain opacity-[0.05] mix-blend-multiply" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[40vh] w-[60vw] rounded-full bg-ink-950/[0.03] blur-[120px]" />
      </div>

      <div className="relative z-10">
        {/* ── Masthead ───────────────────────────────────────────────── */}
        <Reveal variant="up">
          <header className="container-x flex flex-col items-center text-center gap-6 mb-12 md:mb-16">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-ink-950" />
              <span className="font-mono section-label-size uppercase tracking-[0.2em] text-ink-950/50">
                Our Network
              </span>
              <span className="h-px w-8 bg-ink-950" />
            </div>

            <TextBlockAnimation blockColor="#FFD60A">
              <h2 className="font-display text-[44px] sm:text-[64px] md:text-[88px] font-bold leading-[0.95] tracking-[-0.04em] text-ink-950 max-w-5xl">
                Partners and Recognition
              </h2>
            </TextBlockAnimation>

            <p className="font-sans italic text-lg md:text-xl text-ink-950/60 max-w-2xl text-pretty">
              Officially certified by the platforms we build, advertise, and
              scale on — recognised partners across analytics, commerce, and
              social.
            </p>
          </header>
        </Reveal>

        {/* ── Marquee rows ──────────────────────────────────────────────
            Each Marquee owns its own `group` + its own track, so hovering a
            row pauses that row alone. Keep it that way: wrapping both rows in
            a shared `group` would pause them together. */}
        <Marquee speed={18} className="mb-6 md:mb-10">
          {PARTNERS.map((p) => (
            <PartnerLogo key={`fwd-${p.src}`} {...p} />
          ))}
        </Marquee>

        <Marquee speed={22} reverse>
          {[...PARTNERS].reverse().map((p) => (
            <PartnerLogo key={`rev-${p.src}`} {...p} />
          ))}
        </Marquee>

        {/* ── Footnote row ───────────────────────────────────────────── */}
        <Reveal variant="up" delay={0.2}>
          <div className="container-x mt-12 text-center md:mt-16">
            <p className="mx-auto max-w-2xl text-pretty font-sans text-base italic text-ink-950/60 md:text-lg">
              Active partnerships with the platforms that power our paid media,
              e-commerce, and analytics work.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
