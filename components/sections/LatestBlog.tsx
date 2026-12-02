"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import type { BlogPostMeta } from "@/lib/blog";
import styles from "./LatestBlog.module.css";

export function LatestBlog({ posts }: { posts: BlogPostMeta[] }) {
  const [paused, setPaused] = useState(false);
  const canLoop = posts.length >= 4;

  function renderPosts(duplicate = false) {
    return (
      <ul className={styles.group} aria-hidden={duplicate || undefined}>
        {posts.map((post) => (
          <li key={post.slug} className={styles.card}>
            <Link
              href={`/blog/${post.slug}`}
              tabIndex={duplicate ? -1 : undefined}
              className="group block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <div className="relative aspect-video overflow-hidden rounded-lg bg-ink-800">
                {post.coverImage && (
                  <Image
                    src={post.coverImage}
                    alt=""
                    fill
                    sizes="(min-width: 1500px) 420px, (min-width: 768px) 28vw, 78vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                )}
              </div>
              <div className="px-1 pt-4">
                <span className="inline-block rounded-full border border-cream/20 bg-ink-800 px-2.5 py-1 text-xs text-cream/80">
                  {post.category}
                </span>
                <h3 className="mt-2.5 text-lg font-semibold leading-snug text-cream transition-colors group-hover:text-accent group-focus-visible:text-accent">
                  {post.title}
                </h3>
                <p className="mt-2 text-xs text-cream/60">
                  By {post.author} <span aria-hidden="true">·</span> {post.readTime}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section id="latest-blog" aria-labelledby="latest-blog-title" className="relative z-[1] scroll-mt-28 bg-ink-900 py-14 md:py-20">
      <div className="container-x mb-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <h2 id="latest-blog-title" className="font-display text-3xl font-normal leading-tight tracking-tight text-cream md:text-5xl">
          Latest From Our Blog
        </h2>
        <div className="flex items-center gap-3">
          {canLoop && (
            <button
              type="button"
              aria-controls="latest-blog-posts"
              aria-label={paused ? "Resume blog scrolling" : "Pause blog scrolling"}
              onClick={() => setPaused(!paused)}
              className={`${styles.motionControl} h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent`}
            >
              {paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
            </button>
          )}
          <Link href="/blog" className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-black hover:bg-accent-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
            View All Blogs <ArrowUpRight size={15} aria-hidden />
          </Link>
        </div>
      </div>
      {posts.length > 0 && (
        <div
          id="latest-blog-posts"
          className={styles.viewport}
          data-loop={canLoop && !paused}
        >
          <div className={styles.track}>
            {renderPosts()}
            {canLoop && renderPosts(true)}
          </div>
        </div>
      )}
    </section>
  );
}
