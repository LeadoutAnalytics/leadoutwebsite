"use client";

import { useState } from "react";
import Link from "next/link";
import { PostMeta } from "@/types/post";

interface FilteredPostListProps {
  initialPosts: PostMeta[];
}

export default function FilteredPostList({ initialPosts }: FilteredPostListProps) {
  const [selectedAuthor, setSelectedAuthor] = useState<string>("ALL");

  const marcusCount = initialPosts.filter((p) => p.author.toLowerCase() === "marcus").length;
  const mattCount = initialPosts.filter((p) => p.author.toLowerCase() === "matt").length;
  const totalCount = initialPosts.length;

  const filteredPosts =
    selectedAuthor === "ALL"
      ? initialPosts
      : initialPosts.filter((p) => p.author.toUpperCase() === selectedAuthor.toUpperCase());

  return (
    <section className="w-full">
      {/* Sub-header Filter Bar directly from screenshot */}
      <div className="flex flex-wrap items-center justify-between gap-6 pb-6 pt-4 border-b border-neutral-100">
        {/* Left Filter Pill */}
        <div className="flex items-center text-xs font-mono font-bold tracking-widest uppercase">
          <span className="bg-black text-white px-2 py-0.5 mr-2">FILTER</span>
          <span className="text-neutral-400 mr-2">/</span>
          <span className="text-neutral-800">PORTFOLIO</span>
        </div>

        {/* Right Author Tabs with underlines */}
        <div className="flex items-center space-x-8 text-xs font-mono font-bold tracking-widest uppercase">
          <button
            onClick={() => setSelectedAuthor("ALL")}
            className={`pb-2 transition-all relative ${
              selectedAuthor === "ALL"
                ? "text-black border-b-2 border-black"
                : "text-neutral-400 hover:text-black"
            }`}
          >
            ALL WORKS ({totalCount})
          </button>

          <button
            onClick={() => setSelectedAuthor("MARCUS")}
            className={`pb-2 transition-all relative ${
              selectedAuthor === "MARCUS"
                ? "text-black border-b-2 border-black"
                : "text-neutral-400 hover:text-black"
            }`}
          >
            MARCUS ({marcusCount})
          </button>

          <button
            onClick={() => setSelectedAuthor("MATT")}
            className={`pb-2 transition-all relative ${
              selectedAuthor === "MATT"
                ? "text-black border-b-2 border-black"
                : "text-neutral-400 hover:text-black"
            }`}
          >
            MATT ({mattCount})
          </button>
        </div>
      </div>

      {/* Borderless Swiss Post Cascade */}
      <div className="pt-12 pb-24">
        {filteredPosts.length === 0 ? (
          <div className="py-20 text-neutral-400 text-sm font-mono uppercase tracking-wider">
            No entries found for this selection.
          </div>
        ) : (
          <div className="divide-y-0 space-y-16">
            {filteredPosts.map((post, idx) => (
              <article
                key={post.slug}
                className="group relative transition-opacity hover:opacity-95"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  {/* Meta column: Index, Date, Author, Tags */}
                  <div className="md:col-span-3 text-xs font-sans space-y-3 text-neutral-400">
                    <div className="text-black font-extrabold tracking-tight">
                      [{String(idx + 1).padStart(2, "0")}]
                    </div>
                    <div className="text-neutral-900 uppercase font-bold tracking-wider">
                      {post.author}
                    </div>
                    <div className="font-medium text-neutral-500">{post.date}</div>

                    {/* Solid Color Sharp-Cornered Tag System */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(post.tags && post.tags.length > 0 ? post.tags : [post.category || "DATA"]).map(
                        (tag) => {
                          const normalized = tag.toUpperCase().trim();
                          // Swiss solid color pairings derived directly from brand palette
                          let bgClass = "bg-black text-white";
                          if (normalized.includes("TRANSIT")) {
                            bgClass = "bg-blue-600 text-white";
                          } else if (normalized.includes("EDMONTON")) {
                            bgClass = "bg-amber-500 text-black";
                          } else if (normalized.includes("SPATIAL") || normalized.includes("MAP")) {
                            bgClass = "bg-red-600 text-white";
                          } else if (normalized.includes("STAT")) {
                            bgClass = "bg-emerald-600 text-white";
                          }

                          return (
                            <span
                              key={tag}
                              className={`rounded-none px-2 py-0.5 text-[10px] font-mono font-bold tracking-widest uppercase inline-block ${bgClass}`}
                            >
                              {tag}
                            </span>
                          );
                        }
                      )}
                    </div>
                  </div>

                  {/* Content column: Title and Summary */}
                  <div className="md:col-span-9 space-y-4">
                    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-black group-hover:text-neutral-700 transition-colors">
                      <Link
                        href={post.projectUrl || `/posts/${post.slug}`}
                        className="focus:outline-none"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-neutral-600 text-base md:text-lg leading-relaxed max-w-3xl">
                      {post.summary}
                    </p>
                    <div className="pt-2">
                      <Link
                        href={post.projectUrl || `/posts/${post.slug}`}
                        className="inline-flex items-center text-xs font-mono font-bold tracking-widest uppercase text-black hover:opacity-60 transition-opacity"
                      >
                        {post.projectUrl ? "VIEW VISUALIZATION →" : "READ ENTRY →"}
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
