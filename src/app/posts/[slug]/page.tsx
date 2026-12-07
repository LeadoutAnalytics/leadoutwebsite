import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

async function PostContent({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      {/* Top minimal bar */}
      <div className="max-w-4xl mx-auto px-6 pt-12 pb-8 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-neutral-400">
        <Link href="/" className="text-black font-bold hover:opacity-60 transition-opacity">
          ← BACK TO INDEX
        </Link>
        <div>{post.category}</div>
      </div>

      {/* Post Header */}
      <header className="max-w-4xl mx-auto px-6 pt-8 pb-12">
        <div className="flex items-center space-x-4 text-xs font-mono text-neutral-400 mb-6 uppercase tracking-wider">
          <span className="text-black font-bold">BY {post.author}</span>
          <span>•</span>
          <time dateTime={post.date}>{post.date}</time>
          <span>•</span>
          <span>{post.readingTime}</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-black leading-tight">
          {post.title}
        </h1>

        <p className="mt-6 text-xl text-neutral-600 leading-relaxed font-light">
          {post.summary}
        </p>
      </header>

      {/* Post Markdown Body */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        <div
          className="prose prose-neutral max-w-none 
            prose-headings:font-black prose-headings:tracking-tight prose-headings:text-black
            prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4
            prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
            prose-p:text-neutral-700 prose-p:leading-relaxed prose-p:text-lg prose-p:my-6
            prose-blockquote:border-l-2 prose-blockquote:border-black prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-neutral-800
            prose-ul:list-disc prose-ul:my-6 prose-li:my-2 prose-li:text-neutral-700"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        <div className="mt-20 pt-8 border-t border-neutral-100 flex items-center justify-between text-xs font-mono tracking-widest uppercase">
          <Link href="/" className="text-black font-bold hover:opacity-60 transition-opacity">
            ← RETURN TO ALL WORKS
          </Link>
          <span className="text-neutral-400">LEADOUT ANALYTICS</span>
        </div>
      </section>
    </article>
  );
}

export default function PostPage({ params }: PostPageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white text-black px-6 py-12 text-xs font-sans uppercase tracking-widest text-neutral-400">Loading entry...</div>}>
      <PostContent params={params} />
    </Suspense>
  );
}
