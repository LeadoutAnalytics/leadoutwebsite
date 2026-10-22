import Header from "@/components/Header";
import FilteredPostList from "@/components/FilteredPostList";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      <Header />

      <main className="max-w-7xl mx-auto px-6">
        <FilteredPostList initialPosts={posts} />
      </main>

      <footer className="w-full bg-white text-black mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between text-xs font-mono text-neutral-400 gap-4">
          <div>
            © 2026 LEADOUT ANALYTICS. ALL RIGHTS RESERVED.
          </div>
          <div className="tracking-widest uppercase">
            BORDERLESS SWISS EDITION
          </div>
        </div>
      </footer>
    </div>
  );
}
