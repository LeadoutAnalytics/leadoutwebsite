"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { PostMeta } from "@/types/post";

interface FilteredPostListProps {
  initialPosts: PostMeta[];
}

export default function FilteredPostList({ initialPosts }: FilteredPostListProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [selectedAuthor, setSelectedAuthor] = useState<string>("ALL");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Sync state from query string on load/change
  useEffect(() => {
    const tagParam = searchParams.get("tag");
    const authorParam = searchParams.get("author");

    if (tagParam) {
      setSelectedTag(tagParam.toUpperCase().trim());
    } else {
      setSelectedTag(null);
    }

    if (authorParam) {
      setSelectedAuthor(authorParam.toUpperCase().trim());
    }
  }, [searchParams]);

  const setTagFilter = (tag: string | null) => {
    setSelectedTag(tag);
    const params = new URLSearchParams(window.location.search);
    if (tag) {
      params.set("tag", tag);
    } else {
      params.delete("tag");
    }
    const query = params.toString();
    router.push(query ? `/?${query}` : "/", { scroll: false });
  };

  const setAuthorFilter = (author: string) => {
    setSelectedAuthor(author);
    const params = new URLSearchParams(window.location.search);
    if (author !== "ALL") {
      params.set("author", author);
    } else {
      params.delete("author");
    }
    const query = params.toString();
    router.push(query ? `/?${query}` : "/", { scroll: false });
  };

  const clearAllFilters = () => {
    setSelectedAuthor("ALL");
    setSelectedTag(null);
    router.push("/", { scroll: false });
  };

  // Filter pipeline: author + tag
  const filteredPosts = initialPosts.filter((post) => {
    const matchesAuthor =
      selectedAuthor === "ALL" || post.author.toUpperCase() === selectedAuthor.toUpperCase();

    const postTags =
      post.tags && post.tags.length > 0
        ? post.tags.map((t) => t.toUpperCase().trim())
        : [post.category ? post.category.toUpperCase().trim() : "DATA"];

    const matchesTag = selectedTag ? postTags.includes(selectedTag) : true;

    return matchesAuthor && matchesTag;
  });

  const marcusCount = initialPosts.filter((p) => p.author.toLowerCase() === "marcus").length;
  const mattCount = initialPosts.filter((p) => p.author.toLowerCase() === "matt").length;
  const totalCount = initialPosts.length;

  return (
    <section className="w-full">
      {/* Sub-header Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-6 pb-6 pt-4 border-b border-neutral-100">
        {/* Left Filter Pill / Active Filter State */}
        <div className="flex items-center text-xs font-sans font-bold tracking-widest uppercase tabular-nums">
          <span className="bg-black text-white px-2 py-0.5 mr-2">FILTER</span>
          <span className="text-neutral-400 mr-2">/</span>
          {selectedTag ? (
            <div className="flex items-center space-x-2">
              <span className="text-neutral-800">TAG:</span>
              <span className="bg-neutral-900 text-white px-2 py-0.5 text-[11px]">
                {selectedTag}
              </span>
              <button
                onClick={() => setTagFilter(null)}
                className="text-neutral-400 hover:text-black transition-colors ml-1 font-bold underline"
                title="Clear tag filter"
              >
                [CLEAR ✕]
              </button>
            </div>
          ) : (
            <span className="text-neutral-800">PORTFOLIO</span>
          )}
        </div>

        {/* Right Author Tabs with underlines */}
        <div className="flex items-center space-x-8 text-xs font-sans font-bold tracking-widest uppercase tabular-nums">
          <button
            onClick={() => setAuthorFilter("ALL")}
            className={`pb-2 transition-all relative ${
              selectedAuthor === "ALL"
                ? "text-black border-b-2 border-black"
                : "text-neutral-400 hover:text-black"
            }`}
          >
            ALL WORKS ({totalCount})
          </button>

          <button
            onClick={() => setAuthorFilter("MARCUS")}
            className={`pb-2 transition-all relative ${
              selectedAuthor === "MARCUS"
                ? "text-black border-b-2 border-black"
                : "text-neutral-400 hover:text-black"
            }`}
          >
            MARCUS ({marcusCount})
          </button>

          <button
            onClick={() => setAuthorFilter("MATT")}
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
          <div className="py-20 text-neutral-400 text-sm font-mono uppercase tracking-wider space-y-4">
            <div>No entries found matching this selection.</div>
            <button
              onClick={clearAllFilters}
              className="inline-block bg-black text-white px-3 py-1.5 text-xs font-mono font-bold hover:bg-neutral-800 transition-colors"
            >
              RESET ALL FILTERS
            </button>
          </div>
        ) : (
          <div className="divide-y-0 space-y-16 sm:space-y-20">
            {filteredPosts.map((post, idx) => (
              <article
                key={post.slug}
                className="group relative transition-opacity hover:opacity-95"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                  {/* Meta column: Index, Date, Author, Tags */}
                  <div className="lg:col-span-3 text-xs font-sans space-y-3 text-neutral-400">
                    <div className="text-black font-extrabold tracking-tight">
                      [{String(idx + 1).padStart(2, "0")}]
                    </div>
                    <div className="text-neutral-900 uppercase font-bold tracking-wider">
                      {post.author}
                    </div>
                    <div className="font-medium text-neutral-500">{post.date}</div>

                    {/* Interactive Solid Color Sharp-Cornered Tag System */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(post.tags && post.tags.length > 0 ? post.tags : [post.category || "DATA"]).map(
                        (tag) => {
                          const normalized = tag.toUpperCase().trim();
                          const isActive = selectedTag === normalized;

                          let bgClass = "bg-black text-white hover:bg-neutral-800";
                          if (normalized.includes("TRANSIT")) {
                            bgClass = "bg-blue-600 text-white hover:bg-blue-700";
                          } else if (normalized.includes("EDMONTON")) {
                            bgClass = "bg-amber-500 text-black hover:bg-amber-400";
                          } else if (normalized.includes("SPATIAL") || normalized.includes("MAP")) {
                            bgClass = "bg-red-600 text-white hover:bg-red-700";
                          } else if (normalized.includes("STAT")) {
                            bgClass = "bg-emerald-600 text-white hover:bg-emerald-700";
                          }

                          return (
                            <button
                              key={tag}
                              onClick={() => setTagFilter(isActive ? null : normalized)}
                              title={isActive ? `Clear tag filter: ${tag}` : `Filter by tag: ${tag}`}
                              className={`rounded-none px-2 py-0.5 text-[10px] font-mono font-bold tracking-widest uppercase inline-flex items-center transition-transform active:scale-95 cursor-pointer ${bgClass} ${
                                isActive ? "ring-2 ring-black ring-offset-2" : ""
                              }`}
                            >
                              <span>{tag}</span>
                              {isActive && <span className="ml-1 text-[8px]">✕</span>}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>

                  {/* Content column: Title and Summary */}
                  <div className="lg:col-span-9 space-y-4">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-black group-hover:text-neutral-700 transition-colors">
                      <Link
                        href={post.projectUrl || `/posts/${post.slug}`}
                        className="focus:outline-none"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-neutral-600 text-base sm:text-lg md:text-xl leading-relaxed max-w-4xl font-light">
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
