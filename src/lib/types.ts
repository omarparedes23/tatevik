export type Locale = "en" | "ru";

export type Category =
  | "style"
  | "life"
  | "relationships"
  | "travel"
  | "psychology"
  | "dance"
  | "inspiration"
  | "soul";

export interface PostFrontmatter {
  title:       string;
  excerpt:     string;
  date:        string;
  category:    Category;
  tags:        string[];
  coverImage:  string;
  coverAlt:    string;
  featured?:   boolean;
  soul?:       boolean; // marks as a "Soul" (крик души) post
  readingTime?: string;
}

export interface Post {
  slug:        string;
  locale:      Locale;
  frontmatter: PostFrontmatter;
  content:     string;
  readingTime: string;
}

export interface GalleryImage {
  src:    string;
  alt:    string;
  width:  number;
  height: number;
  span?:  "tall" | "wide" | "normal";
}
