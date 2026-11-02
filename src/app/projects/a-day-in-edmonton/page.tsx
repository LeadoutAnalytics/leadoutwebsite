import Header from "@/components/Header";
import DayInEdmontonBirdsEyeView from "@/components/DayInEdmontonBirdsEyeView";
import Link from "next/link";
import { ArrowLeft, Clock, MapPin, Activity, Terminal } from "lucide-react";

export const metadata = {
  title: "A Day in Edmonton Transit | Bird's-Eye Telemetry | Leadout Analytics",
  description:
    "24-hour bird's-eye transit telemetry simulation across the City of Edmonton transit grid, tracking bus routes and LRT networks from 3:30 AM to 12:57 AM.",
};

export default function DayInEdmontonPage() {
  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      <Header compact />

      <main className="max-w-7xl mx-auto px-6 pt-2 pb-24">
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
            A Day in Edmonton: Bird&apos;s-Eye Transit Telemetry
          </h1>
          <p className="mt-3 text-base md:text-lg text-neutral-600 leading-relaxed font-light">
            A continuous simulation tracking scheduled transit runs across Edmonton from 3:30 AM through 12:57 AM.
          </p>
        </div>

        {/* Interactive Video Player Component */}
        <div className="my-4">
          <DayInEdmontonBirdsEyeView />
        </div>

        {/* Technical Data Specification Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-12 border-t border-neutral-100">
          <div className="p-6 bg-neutral-50 border border-neutral-100">
            <div className="flex items-center space-x-2 text-neutral-400 text-xs font-mono uppercase mb-2">
              <Clock className="w-3.5 h-3.5" />
              <span>TIME HORIZON</span>
            </div>
            <div className="text-xl font-bold font-mono">21h 27m</div>
            <p className="text-xs text-neutral-500 mt-1">3:30 AM Launch to 12:57 AM Final Run</p>
          </div>

          <div className="p-6 bg-neutral-50 border border-neutral-100">
            <div className="flex items-center space-x-2 text-neutral-400 text-xs font-mono uppercase mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>COORDINATE LOCK</span>
            </div>
            <div className="text-xl font-bold font-mono">53.5461° N</div>
            <p className="text-xs text-neutral-500 mt-1">113.4938° W, Zoom 11.2 (Orthogonal)</p>
          </div>

          <div className="p-6 bg-neutral-50 border border-neutral-100">
            <div className="flex items-center space-x-2 text-neutral-400 text-xs font-mono uppercase mb-2">
              <Activity className="w-3.5 h-3.5" />
              <span>FRAME RATE</span>
            </div>
            <div className="text-xl font-bold font-mono">60.0 FPS</div>
            <p className="text-xs text-neutral-500 mt-1">Hardware Composite Canvas Capture</p>
          </div>

          <div className="p-6 bg-neutral-50 border border-neutral-100">
            <div className="flex items-center space-x-2 text-neutral-400 text-xs font-mono uppercase mb-2">
              <Terminal className="w-3.5 h-3.5" />
              <span>TRANSIT MODES</span>
            </div>
            <div className="text-xl font-bold font-mono">LRT + BUS</div>
            <p className="text-xs text-neutral-500 mt-1">Valley, Capital, Metro, and Feeder Lines</p>
          </div>
        </div>

        {/* Narrative / Methodology Section */}
        <section className="pt-16 max-w-3xl space-y-6 text-neutral-700 leading-relaxed">
          <h2 className="text-2xl font-black tracking-tight text-black">
            System Methodology &amp; Spatial Pipeline
          </h2>
          <p>
            Edmonton operates an interconnected transit network covering standard bus routes, express connections, and three light rail transit lines. Capturing the entire 24-hour cycle demands high-cadence temporal interpolation, translating discrete timetable stops into smooth motion curves.
          </p>
          <p>
            The visualization renders standard bus transit alongside the Valley, Capital, and Metro light rail transit routes. As the timeline progresses past morning and evening commute peaks, vehicle density concentrates toward central transfer nodes before tapering down to late-night OWL service.
          </p>
        </section>
      </main>
    </div>
  );
}
