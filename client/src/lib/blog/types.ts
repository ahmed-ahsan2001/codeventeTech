import type { ReactNode } from "react";

export interface BlogPostMeta {
  slug: string;
  title: string;
  /** Browser title / SERP — omit trailing " | CodeVente Blog" when set */
  seoTitle?: string;
  seoDescription?: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  relatedSlugs?: string[];
}

export type BlogPost = BlogPostMeta & {
  Content: () => ReactNode;
};
