import Header from "@/components/Header";
import { getAllPosts } from "@/lib/posts";
import Link from "next/link";

export default function ProjectIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="pb-8 mb-8 border-b border-neutral-100 flex items-center justify-between">
          <h2 className="text-sm font-mono font-bold tracking-widest uppercase">
            FULL ARCHIVAL INDEX ({posts.length})
          </h2>
          <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
            SORT: CHRONOLOGICAL (DESC)
          </span>
        </div>

        <div className="space-y-6">
          {posts.map((post, idx) => (
            <div
              key={post.slug}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 py-4 border-b border-neutral-50 items-baseline"
            >
              <div className="md:col-span-1 text-xs font-mono text-neutral-400">
                #{String(idx + 1).padStart(2, "0")}
              </div>
              <div className="md:col-span-2 text-xs font-mono text-neutral-500">
                {post.date}
              </div>
              <div className="md:col-span-2 text-xs font-mono uppercase font-semibold text-neutral-800">
                {post.author}
              </div>
              <div className="md:col-span-5">
                <Link
                  href={`/posts/${post.slug}`}
                  className="font-bold text-lg hover:underline underline-offset-4"
                >
                  {post.title}
                </Link>
              </div>
              <div className="md:col-span-2 text-right text-xs font-mono text-neutral-400 uppercase">
                {post.category}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
