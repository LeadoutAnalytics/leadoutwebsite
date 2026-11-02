export interface PostMeta {
  title: string;
  slug: string;
  date: string;
  author: "Marcus" | "Matt" | string;
  summary: string;
  category?: string;
  tags?: string[];
  readingTime?: string;
  featured?: boolean;
  projectUrl?: string;
}

export interface Post extends PostMeta {
  contentHtml: string;
}
