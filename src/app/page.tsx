import { Suspense } from "react";
import Header from "@/components/Header";
import FilteredPostList from "@/components/FilteredPostList";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      <Header />

      <main className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 pb-20">
        <Suspense fallback={<div className="py-12 text-xs font-mono text-neutral-400">LOADING FEED...</div>}>
          <FilteredPostList initialPosts={posts} />
        </Suspense>
      </main>
    </div>
  );
}
