import Header from "@/components/Header";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      <Header />

      <main className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 py-16 space-y-12">
        <div className="border-b border-neutral-100 pb-4">
          <span className="text-xs font-mono font-bold tracking-widest uppercase">
            ABOUT / LEADOUT ANALYTICS
          </span>
        </div>

        <div className="space-y-6 text-xl leading-relaxed text-neutral-800 font-light">
          <p>
            <strong className="font-bold text-black">Leadout Analytics</strong> is the work of two analysts who investigate numbers, data visualization, digital storytelling, workflow improvements, and really anything else that gets our curious brains ticking.
          </p>
          <p>
            We treat Leadout partially as a working archive for projects and a showcase for our abilities. We like feedback and ideas, so please reach out if you want to work with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
          <div className="space-y-3">
            <h3 className="text-sm font-mono font-bold tracking-widest uppercase text-black">
              MARCUS
            </h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              The less cool one.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-mono font-bold tracking-widest uppercase text-black">
              MATT
            </h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              The cool one.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
