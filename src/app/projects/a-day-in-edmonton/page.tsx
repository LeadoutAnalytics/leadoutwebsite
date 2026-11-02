import Header from "@/components/Header";
import DayInEdmontonBirdsEyeView from "@/components/DayInEdmontonBirdsEyeView";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "One Transit Day in Edmonton | Leadout Analytics",
  description:
    "24-hour transit simulation across the City of Edmonton transit grid, tracking bus routes and LRT networks from 3:30 AM to 12:57 AM.",
};

export default function DayInEdmontonPage() {
  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      <Header compact />

      <main className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 pt-2 pb-24">
        {/* Breadcrumb / Back Link */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs font-mono font-bold tracking-widest uppercase hover:opacity-60 transition-opacity"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RETURN TO PORTFOLIO</span>
          </Link>
        </div>

        {/* Project Title & Context */}
        <div className="pt-6 pb-6 max-w-4xl">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            One Transit Day in Edmonton
          </h1>
          <p className="mt-3 text-base md:text-lg text-neutral-600 leading-relaxed font-light">
            An animated map of a typical Wednesday across Edmonton, showing the scheduled paths and timing of all city buses and trains from morning rollouts to the final late-night runs.
          </p>
        </div>

        {/* Interactive Video Player Component */}
        <div className="my-4">
          <DayInEdmontonBirdsEyeView />
        </div>

        {/* Narrative / Methodology Section */}
        <section className="pt-12 max-w-3xl space-y-6 text-neutral-700 leading-relaxed">
          <h2 className="text-2xl font-black tracking-tight text-black">
            Methodology
          </h2>
          <p>
            This visualization uses the Edmonton Transit Service GTFS feed, which is the external data feed used by Google Maps, Apple Maps, and the Transit app. It shows the scheduled location and timing of all ETS buses and trains.
          </p>
          <p>
            This particular day was set as a Wednesday to highlight the weekday travel peaks in the AM and PM.
          </p>
        </section>
      </main>
    </div>
  );
}
