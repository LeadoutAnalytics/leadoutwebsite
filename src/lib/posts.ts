import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import { Post, PostMeta } from "@/types/post";

const postsDirectory = path.join(process.cwd(), "content", "posts");

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      // Simple reading time estimation
      const words = content.trim().split(/\s+/).length;
      const readingTime = `${Math.max(1, Math.ceil(words / 200))} min read`;

      // Extract tags or fallback to category
      let tags: string[] = [];
      if (Array.isArray(data.tags)) {
        tags = data.tags;
      } else if (typeof data.tags === "string") {
        tags = data.tags.split(",").map((t: string) => t.trim());
      } else if (data.category) {
        tags = [data.category];
      }

      return {
        slug,
        title: data.title || slug,
        date: data.date || "2026-01-01",
        author: data.author || "Leadout",
        summary: data.summary || "",
        category: data.category || "Data",
        tags,
        featured: Boolean(data.featured),
        readingTime,
        projectUrl: data.projectUrl || undefined,
      } as PostMeta;
    });

  // Sort posts by date descending
  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const processedContent = await remark().use(html).process(content);
  const contentHtml = processedContent.toString();

  const words = content.trim().split(/\s+/).length;
  const readingTime = `${Math.max(1, Math.ceil(words / 200))} min read`;

  return {
    slug,
    title: data.title || slug,
    date: data.date || "2026-01-01",
    author: data.author || "Leadout",
    summary: data.summary || "",
    category: data.category || "Data",
    featured: Boolean(data.featured),
    readingTime,
    contentHtml,
  };
}
