// /lib/blog.ts — WordPress JSON API as source of truth
// All posts are fetched from the stealthdigital.in/wp WordPress install.
// Existing UI (BlogPostMeta / BlogPost shapes and exported function names)
// is preserved so app/blog/page.tsx and app/blog/[slug]/page.tsx compile unchanged.

export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  authorRole: string;
  category: string;
  readTime: string;
  coverImage: string;
  tags: string[];
}

export interface BlogPost extends BlogPostMeta {
  content: string; // rendered HTML
}

const FALLBACK_AUTHOR = "Stealth Digital";
const FALLBACK_CATEGORY = "Uncategorized";
const BASE_URL =
  process.env.WORDPRESS_API_URL ??
  "https://www.stealthdigital.in/wp/wp-json/wp/v2";

// --- HTML utilities ------------------------------------------------------

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  hellip: "…",
  laquo: "«",
  raquo: "»",
  ldquo: "“",
  rdquo: "”",
  lsquo: "‘",
  rsquo: "’",
  bull: "•",
  middot: "·",
  copy: "©",
  reg: "®",
  trade: "™",
};

function decodeHtmlEntities(input: string): string {
  return input.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (match, body) => {
    if (body.startsWith("#x") || body.startsWith("#")) {
      const codePoint = body.startsWith("#x")
        ? parseInt(body.slice(2), 16)
        : parseInt(body.slice(1), 10);
      if (!Number.isFinite(codePoint)) return match;
      try {
        return String.fromCodePoint(codePoint);
      } catch {
        return match;
      }
    }
    return NAMED_ENTITIES[body.toLowerCase()] ?? match;
  });
}

// Strip ALL tags AND decode entities. For title/excerpt consumption as text.
function stripHtml(input: string): string {
  const noTags = input.replace(/<[^>]*>/g, "");
  return decodeHtmlEntities(noTags).replace(/\s+/g, " ").trim();
}

// Decoded text but keep inner tags intact. Used when caller wants e.g. <strong> preserved.
function decodeKeepTags(input: string): string {
  return decodeHtmlEntities(input);
}

// --- Field pickers -------------------------------------------------------

interface WPEmbedded {
  author?: Array<{ name?: string; slug?: string }>;
  "wp:featuredmedia"?: Array<{
    source_url?: string;
    media_details?: {
      sizes?: Record<string, { source_url?: string }>;
    };
  }>;
  "wp:term"?: Array<
    Array<{
      taxonomy: string;
      name: string;
      slug: string;
    }>
  >;
}

interface WPPost {
  id: number;
  slug: string;
  date: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  _embedded?: WPEmbedded;
}

function pickFeaturedImage(embedded: WPEmbedded | undefined): string {
  const media = embedded?.["wp:featuredmedia"]?.[0];
  if (!media) return "";
  const sizes = media.media_details?.sizes ?? {};
  return (
    sizes.large?.source_url ??
    sizes.medium_large?.source_url ??
    sizes.full?.source_url ??
    media.source_url ??
    ""
  );
}

function pickCategory(embedded: WPEmbedded | undefined): string {
  const terms = embedded?.["wp:term"]?.[0] ?? [];
  return terms[0]?.name ?? FALLBACK_CATEGORY;
}

function pickTags(embedded: WPEmbedded | undefined): string[] {
  const allTerms = embedded?.["wp:term"] ?? [];
  const tagBucket = allTerms.find((bucket) =>
    bucket.some((t) => t.taxonomy === "post_tag"),
  );
  if (!tagBucket) return [];
  return tagBucket.filter((t) => t.taxonomy === "post_tag").map((t) => t.name);
}

function calcReadTime(html: string): string {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function mapPost(post: WPPost): BlogPostMeta {
  return {
    slug: post.slug,
    title: stripHtml(post.title?.rendered ?? ""),
    excerpt: stripHtml(post.excerpt?.rendered ?? ""),
    date: post.date,
    author: FALLBACK_AUTHOR,
    authorRole: "",
    category: pickCategory(post._embedded),
    readTime: calcReadTime(post.content?.rendered ?? ""),
    coverImage: pickFeaturedImage(post._embedded),
    tags: pickTags(post._embedded),
  };
}

// --- Fetch helpers -------------------------------------------------------

async function fetchAllPosts(limit = 100): Promise<WPPost[]> {
  const url = `${BASE_URL}/posts?per_page=${limit}&_embed=1&orderby=date&order=desc`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) {
    throw new Error(`WP API ${res.status} on ${url}`);
  }
  const data = (await res.json()) as WPPost[];
  return Array.isArray(data) ? data : [];
}

async function fetchPostBySlug(slug: string): Promise<WPPost | null> {
  const url = `${BASE_URL}/posts?slug=${encodeURIComponent(slug)}&_embed=1`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) return null;
  const data = (await res.json()) as WPPost[];
  return Array.isArray(data) && data.length > 0 ? data[0] : null;
}

// --- Public API (matches previous signatures) ---------------------------

export async function getAllPosts(): Promise<BlogPostMeta[]> {
  const posts = await fetchAllPosts();
  return posts.map(mapPost);
}

export async function getLatestPosts(limit: number): Promise<BlogPostMeta[]> {
  const posts = await fetchAllPosts(limit);
  return posts.map(mapPost);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const post = await fetchPostBySlug(slug);
  if (!post) return null;
  const meta = mapPost(post);
  return {
    ...meta,
    // Keep decoded entities so <strong> etc. inside titles render, but tags
    // stripped where appropriate. For content we want raw HTML for prose-stealth.
    content: decodeKeepTags(post.content?.rendered ?? ""),
  };
}

export async function getAllSlugs(): Promise<string[]> {
  const posts = await fetchAllPosts();
  return posts.map((p) => p.slug);
}

export async function getRelatedPosts(
  currentSlug: string,
  limit = 3,
): Promise<BlogPostMeta[]> {
  const all = await getAllPosts();
  return all.filter((p) => p.slug !== currentSlug).slice(0, limit);
}

export async function getCategories(): Promise<string[]> {
  const all = await getAllPosts();
  const set = new Set<string>();
  for (const p of all) {
    if (p.category) set.add(p.category);
  }
  return Array.from(set);
}
