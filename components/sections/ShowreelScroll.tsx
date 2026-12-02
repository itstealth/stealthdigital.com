"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * ShowreelScroll — cinematic scroll-driven video, placed directly below
 * the hero. The video is a true inline element in the "We [video] Do."
 * heading, animated purely with a GSAP scale transform.
 *
 *   Stage 1 (0 → 20%):  Video holds as a centered rounded card (~80vw).
 *   Stage 2 (20 → 80%): Video scales to 2.5x → fills the screen.
 *   Stage 3 (80 → 100%): Video scales to 1x, settles inline in heading.
 *
 * Geometry worth knowing before touching the classes below. The video is
 * scaled about its own centre, and at 2.5x it measures exactly one
 * viewport tall — it fills the screen only because the heading's centre
 * coincides with the viewport's centre. The heading therefore has to be
 * vertically centred on the viewport while the section is pinned, or the
 * fullscreen moment shows a black band on one side.
 *
 * That is also why this section is deliberately NOT 100vh. A full-height
 * section with centred content always leaves half a screen of dead black
 * under the heading once the animation is done. Instead:
 *
 *     padding-top    = (100vh − headingHeight) / 2 + 60px   [heading = 22.5vw]
 *     section height = padding-top + headingHeight + 60px
 *
 * i.e. 60px of breathing room above the heading, and the section ends 60px
 * under it. The backdrop layer still covers a full 100vh so the video can
 * fill the screen while the section is pinned.
 *
 * The 60px above the heading is exactly why the pin starts at
 * `top+=60 top` rather than `top top`: with the extra top padding the
 * heading sits 60px lower in the section, so the section has to scroll
 * that much further before it pins, which is the moment the heading's
 * centre lines up with the viewport's centre. Pin too early and the whole
 * fullscreen pass is off by 60px.
 *
 * NOTE on cleanup: GSAP's `pin: true` wraps the section in a pin spacer
 * outside the React tree. When the component unmounts during page
 * navigation, React tries to remove the section from its original
 * parent (`<main>`) but GSAP still has it inside the pin spacer,
 * causing "removeChild: node is not a child of this node". We fix this
 * by using `useLayoutEffect` (sync cleanup) and killing all
 * ScrollTriggers + reverting the context BEFORE React commits the
 * unmount.
 */
const HLS_SRC = "/videos/hls/render/index.m3u8";
const MP4_FALLBACK_SRC = "/videos/Render-web.mp4";

// Space above the "We ▶ Do" heading, on top of the centring offset.
const TOP_GAP = 60;

export function ShowreelScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoBoxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Load the video as HLS chunks (via hls.js, or natively in Safari) so the
  // browser only fetches small segments as playback progresses instead of
  // the whole file upfront. Falls back to the plain mp4 if HLS isn't usable.
  useEffect(() => {
    const video = videoRef.current!;
    let hls: import("hls.js").default | undefined;

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = HLS_SRC;
    } else {
      import("hls.js").then(({ default: Hls }) => {
        if (Hls.isSupported()) {
          hls = new Hls();
          hls.loadSource(HLS_SRC);
          hls.attachMedia(video);
        } else {
          video.src = MP4_FALLBACK_SRC;
        }
      });
    }

    return () => hls?.destroy();
  }, []);

  // useLayoutEffect runs cleanup synchronously BEFORE React commits
  // unmount, which is essential when GSAP has re-parented the section.
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Sync with Lenis smooth scroll
    const lenis = (window as any).lenis;
    const onLenisScroll = () => ScrollTrigger.update();
    if (lenis?.on) lenis.on("scroll", onLenisScroll);

    const ctx = gsap.context(() => {
      const section = sectionRef.current!;
      const videoBox = videoBoxRef.current!;

      // Init: scale the inline video to its initial centered-card size.
      gsap.set(videoBox, {
        scale: 2,
        borderRadius: "12px",
        force3D: true,
        transformOrigin: "center center",
      });

      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: section,
          // 60px later than "top top" — see the geometry note above. Both
          // this and the end distance are viewport-relative, so they are
          // functions and re-resolved on refresh.
          start: () => `top+=${TOP_GAP} top`,
          end: () => "+=" + window.innerHeight * 1.8,
          scrub: true,
          pin: true,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
        },
      });

      // Stage 2: expand to fullscreen (scale 2 → 2.5)
      tl.to(
        videoBox,
        {
          scale: 2.5,
          borderRadius: "0px",
          ease: "power2.out",
          duration: 0.5,
        },
        0
      );

      // Stage 3: shrink to final inline size (scale 2.5 → 1) — slow easing
      // so the shrink feels gradual and cinematic at the end.
      tl.to(
        videoBox,
        {
          scale: 1,
          borderRadius: "20px",
          ease: "power2.inOut",
          duration: 0.4,
        },
        0.6
      );
    }, sectionRef);

    return () => {
      // Kill ALL ScrollTriggers synchronously. This unwraps the pin
      // spacer and restores the section to its original parent BEFORE
      // React's unmount commit phase.
      ScrollTrigger.getAll().forEach((st) => st.kill(true));
      if (lenis?.off) lenis.off("scroll", onLenisScroll);
      ctx.revert();
    };
  }, []);

  return (
    // Height = padding-top + heading + 60px, where padding-top is
    // (100vh − 22.5vw) / 2 + 60px. See the geometry note up top.
    <section
      ref={sectionRef}
      className="relative h-[calc(50vh_+_11.25vw_+_120px)] w-full bg-ink-950"
    >
      {/* Black backdrop, one full viewport tall. The section is shorter than
          the viewport, but the video still has to be able to fill the screen
          while the section is pinned — this layer supplies the black for the
          rest of the screen. Paint order: it comes first, so the heading
          (and the video inside it) sits on top. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-screen bg-ink-950"
      />

      {/* Heading with inline video: 60px above it, 60px under it */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-start px-4 pt-[calc(50vh_-_11.25vw_+_60px)] pb-[60px]">
        <h2 className="flex items-center justify-center font-display text-[10vw] font-semibold leading-none tracking-[-0.03em] text-cream md:text-[8vw]">
          <span className="shrink-0">We</span>

          {/* Video slot — always 40vw in layout; inner video is GSAP-scaled */}
          <span className="relative mx-[0.25em] inline-block aspect-video w-[40vw] shrink-0 align-middle">
            <div
              ref={videoBoxRef}
              className="absolute inset-0 overflow-hidden shadow-2xl shadow-black/50 will-change-transform"
            >
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover"
                preload="auto"
                autoPlay
                muted
                loop
                playsInline
              />
            </div>
          </span>

          <span className="shrink-0">Do</span>
        </h2>
      </div>
    </section>
  );
}
