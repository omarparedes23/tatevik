import fs                from "fs";
import path              from "path";
import matter            from "gray-matter";
import { Post, Locale, PostFrontmatter, Category } from "./types";
import { estimateReadingTime } from "./utils";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

/** Return all MDX files for a given locale */
function getPostFiles(locale: Locale): string[] {
  const dir = path.join(POSTS_DIR, locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
}

/** Parse a single post file */
function parsePost(locale: Locale, filename: string): Post {
  const fullPath = path.join(POSTS_DIR, locale, filename);
  const raw      = fs.readFileSync(fullPath, "utf-8");
  const { data, content } = matter(raw);
  const slug = filename.replace(/\.mdx?$/, "");

  return {
    slug,
    locale,
    frontmatter:  data as PostFrontmatter,
    content,
    readingTime:  estimateReadingTime(content, locale),
  };
}

/** Get all posts for a locale, sorted by date (newest first) */
export function getAllPosts(locale: Locale): Post[] {
  const files = getPostFiles(locale);
  return files
    .map((f) => parsePost(locale, f))
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime()
    );
}

/** Get a single post by slug */
export function getPostBySlug(locale: Locale, slug: string): Post | null {
  const filename = `${slug}.mdx`;
  const fullPath = path.join(POSTS_DIR, locale, filename);
  if (!fs.existsSync(fullPath)) {
    // Try .md extension
    const mdPath = path.join(POSTS_DIR, locale, `${slug}.md`);
    if (!fs.existsSync(mdPath)) return null;
    return parsePost(locale, `${slug}.md`);
  }
  return parsePost(locale, filename);
}

/** Get posts by category */
export function getPostsByCategory(locale: Locale, category: Category): Post[] {
  return getAllPosts(locale).filter(
    (p) => p.frontmatter.category === category
  );
}

/** Get featured posts */
export function getFeaturedPosts(locale: Locale, limit = 3): Post[] {
  const all = getAllPosts(locale);
  const featured = all.filter((p) => p.frontmatter.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  // Fill with latest if not enough featured
  const others = all.filter((p) => !p.frontmatter.featured);
  return [...featured, ...others].slice(0, limit);
}

/** Get Soul (крик души) posts */
export function getSoulPosts(locale: Locale): Post[] {
  return getAllPosts(locale).filter(
    (p) => p.frontmatter.soul || p.frontmatter.category === "soul"
  );
}

/** Get all slugs for static generation */
export function getAllSlugs(locale: Locale): string[] {
  return getPostFiles(locale).map((f) => f.replace(/\.mdx?$/, ""));
}
