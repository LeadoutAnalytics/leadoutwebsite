import Header from "@/components/Header";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      <Header />

      <main className="max-w-4xl mx-auto px-6 py-16 space-y-12">
        <div className="border-b border-neutral-100 pb-4">
          <span className="text-xs font-mono font-bold tracking-widest uppercase">
            ABOUT / LEADOUT ANALYTICS
          </span>
        </div>

        <div className="space-y-6 text-xl leading-relaxed text-neutral-800 font-light">
          <p>
            <strong className="font-bold text-black">Leadout Analytics</strong> documents the independent work of two curious analysts who investigate numbers, computational workflows, and visual communication.
          </p>
          <p>
            We treat this site as a working archive for projects that capture our attention. Our focus spans raw data pipelines, operational processes, and experimental charts designed to clarify complex findings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
          <div className="space-y-3">
            <h3 className="text-sm font-mono font-bold tracking-widest uppercase text-black">
              GARTH
            </h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              Data architecture, distributed streaming telemetry, micro-cadence sensor sampling, and edge computation in competitive cycling.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-mono font-bold tracking-widest uppercase text-black">
              WAYNE
            </h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              Statistical modeling, normalized power heuristics, metabolic fatigue decay curves, and race-pacing optimization.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
