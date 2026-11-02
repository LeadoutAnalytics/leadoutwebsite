export interface PostMeta {
  title: string;
  slug: string;
  date: string;
  author: "Garth" | "Wayne" | string;
  summary: string;
  category?: string;
  readingTime?: string;
  featured?: boolean;
  projectUrl?: string;
}

export interface Post extends PostMeta {
  contentHtml: string;
}
