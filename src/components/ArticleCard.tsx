import Image             from "next/image";
import { Link }          from "@/i18n/navigation";
import { Post }          from "@/lib/types";
import { cn, formatDate, categoryLabels } from "@/lib/utils";

interface ArticleCardProps {
  post:       Post;
  locale:     string;
  variant?:   "default" | "featured" | "compact" | "soul";
  className?: string;
}

export default function ArticleCard({
  post,
  locale,
  variant   = "default",
  className,
}: ArticleCardProps) {
  const { frontmatter, slug, readingTime } = post;
  const href    = `/${post.frontmatter.soul ? "soul" : "journal"}/${slug}`;
  const catLabel = categoryLabels[frontmatter.category]?.[locale as "en" | "ru"] ?? frontmatter.category;

  if (variant === "compact") {
    return (
      <article className={cn("group flex gap-4 items-start", className)}>
        <div className="card-image-wrap w-20 h-20 flex-shrink-0 rounded-sm overflow-hidden">
          <Image
            src={frontmatter.coverImage}
            alt={frontmatter.coverAlt}
            width={80}
            height={80}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="eyebrow text-[10px] mb-1">{catLabel}</p>
          <Link href={href}>
            <h3 className="font-serif text-base leading-snug text-brown-700 group-hover:text-gold transition-colors duration-200 line-clamp-2">
              {frontmatter.title}
            </h3>
          </Link>
          <p className="text-xs text-brown-400 mt-1">{readingTime}</p>
        </div>
      </article>
    );
  }

  if (variant === "featured") {
    return (
      <article className={cn("group relative overflow-hidden rounded-sm", className)}>
        <div className="card-image-wrap aspect-[4/5] relative">
          <Image
            src={frontmatter.coverImage}
            alt={frontmatter.coverAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-brown-700/80 via-brown-700/20 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 text-beige-100">
          <p className="eyebrow text-beige-300 mb-2">{catLabel}</p>
          <Link href={href}>
            <h3 className="font-serif text-xl leading-tight group-hover:text-gold transition-colors duration-300">
              {frontmatter.title}
            </h3>
          </Link>
          <p className="text-xs text-beige-300 mt-2 line-clamp-2">{frontmatter.excerpt}</p>
          <div className="flex items-center gap-3 mt-3">
            <span className="text-xs text-beige-400">{formatDate(frontmatter.date, locale)}</span>
            <span className="text-beige-400">·</span>
            <span className="text-xs text-beige-400">{readingTime}</span>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "soul") {
    return (
      <article className={cn("group border-l-2 border-rose-dust pl-6 py-2", className)}>
        <p className="eyebrow text-rose-dust mb-2">{catLabel}</p>
        <Link href={href}>
          <h3 className="font-serif text-xl leading-snug text-brown-700 group-hover:text-rose-dust transition-colors duration-200 mb-2">
            {frontmatter.title}
          </h3>
        </Link>
        <p className="text-sm text-brown-500 leading-relaxed line-clamp-3">{frontmatter.excerpt}</p>
        <div className="flex items-center gap-3 mt-4">
          <span className="text-xs text-brown-400">{formatDate(frontmatter.date, locale)}</span>
          <span className="text-brown-300">·</span>
          <span className="text-xs text-brown-400">{readingTime}</span>
        </div>
      </article>
    );
  }

  // Default card
  return (
    <article className={cn("group", className)}>
      <div className="card-image-wrap aspect-[3/2] relative overflow-hidden rounded-sm mb-5">
        <Image
          src={frontmatter.coverImage}
          alt={frontmatter.coverAlt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="space-y-2">
        <p className="eyebrow">{catLabel}</p>
        <Link href={href}>
          <h3 className="font-serif text-xl leading-snug text-brown-700 group-hover:text-gold transition-colors duration-200">
            {frontmatter.title}
          </h3>
        </Link>
        <p className="text-sm text-brown-500 leading-relaxed line-clamp-2">{frontmatter.excerpt}</p>
        <div className="flex items-center gap-3 pt-1">
          <span className="text-xs text-brown-400">{formatDate(frontmatter.date, locale)}</span>
          <span className="text-brown-300">·</span>
          <span className="text-xs text-brown-400">{readingTime}</span>
        </div>
      </div>
    </article>
  );
}
