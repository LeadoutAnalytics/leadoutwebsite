"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw,
  Clock,
  Radio,
  Layers,
} from "lucide-react";

interface Milestone {
  label: string;
  pct: number;
  timeStr: string;
}

const MILESTONES: Milestone[] = [
  { label: "Launch", pct: 0, timeStr: "3:30 AM" },
  { label: "Morning Rush", pct: 0.163, timeStr: "7:00 AM" },
  { label: "Midday", pct: 0.395, timeStr: "12:00 PM" },
  { label: "Evening Rush", pct: 0.628, timeStr: "5:00 PM" },
  { label: "Midnight", pct: 0.953, timeStr: "12:00 AM" },
  { label: "Final Run", pct: 1.0, timeStr: "12:57 AM" },
];

function formatSimulatedTime(pct: number): string {
  // 3:30 AM (12600s) to 12:57 AM next day (90000s)
  // Total span = 77400 seconds (21 hours 30 mins)
  const clamped = Math.max(0, Math.min(1, pct));
  const totalSeconds = 12600 + clamped * (90000 - 12600);
  const totalMinutes = Math.floor(totalSeconds / 60);

  const normalizedMinutes = totalMinutes % (24 * 60);
  const hours24 = Math.floor(normalizedMinutes / 60);
  const minutes = normalizedMinutes % 60;

  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;

  const hh = hours12.toString();
  const mm = minutes.toString().padStart(2, "0");

  return `${hh}:${mm} ${period}`;
}

export default function DayInEdmontonBirdsEyeView() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [progress, setProgress] = useState<number>(0);
  const [currentTimeStr, setCurrentTimeStr] = useState<string>("3:30 AM");
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showControls, setShowControls] = useState<boolean>(true);

  // Sync timeline progress
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const duration = videoRef.current.duration;
    const current = videoRef.current.currentTime;
    if (duration > 0) {
      const pct = current / duration;
      setProgress(pct);
      setCurrentTimeStr(formatSimulatedTime(pct));
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handleSpeedChange = (speed: number) => {
    if (!videoRef.current) return;
    videoRef.current.playbackRate = speed;
    setPlaybackRate(speed);
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetPct = parseFloat(e.target.value);
    if (!videoRef.current) return;
    const duration = videoRef.current.duration;
    if (duration > 0) {
      videoRef.current.currentTime = targetPct * duration;
      setProgress(targetPct);
      setCurrentTimeStr(formatSimulatedTime(targetPct));
    }
  };

  const jumpToMilestone = (pct: number) => {
    if (!videoRef.current) return;
    const duration = videoRef.current.duration;
    if (duration > 0) {
      videoRef.current.currentTime = pct * duration;
      setProgress(pct);
      setCurrentTimeStr(formatSimulatedTime(pct));
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
      className="relative w-full rounded-none bg-slate-950 border border-slate-800 text-slate-100 shadow-[4px_4px_0px_0px_#000] overflow-hidden group select-none font-sans"
    >
      {/* Top Telemetry Header HUD */}
      <div className="flex flex-wrap items-center justify-between px-6 py-4 bg-slate-900/90 border-b border-slate-800 backdrop-blur-sm gap-4">
        <div className="flex items-center space-x-3">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
          </span>
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-slate-200">
            ETS / BIRDS-EYE TRANSIT TELEMETRY
          </div>
          <span className="text-slate-600">|</span>
          <div className="text-xs font-mono text-slate-400 hidden sm:inline">
            CENTER: [53.5461°N, 113.4938°W]
          </div>
        </div>

        {/* Live Simulation Clock HUD */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 border border-slate-800 shadow-[2px_2px_0px_0px_#000]">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-xs font-mono text-slate-400 tracking-wider">SIM TIME:</span>
            <span className="text-sm font-mono font-bold text-white tracking-widest min-w-[70px]">
              {currentTimeStr}
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-2 text-[11px] font-mono text-slate-400 bg-slate-950 px-2.5 py-1.5 border border-slate-800">
            <Radio className="w-3 h-3 text-emerald-400" />
            <span>60 FPS RECORDED HUD</span>
          </div>
        </div>
      </div>

      {/* Main Video Viewport */}
      <div className="relative aspect-video w-full bg-black overflow-hidden flex items-center justify-center">
        <video
          ref={videoRef}
          src="/videos/ETS_A_Day_in_Edmonton_BirdsEye.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => setIsPlaying(false)}
          className="w-full h-full object-contain cursor-pointer"
          onClick={togglePlay}
        />

        {/* Floating Play Overlay Indicator on Pause */}
        {!isPlaying && (
          <div
            onClick={togglePlay}
            className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer backdrop-blur-[2px] transition-all"
          >
            <div className="h-16 w-16 bg-white text-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000] border-2 border-black hover:scale-105 transition-transform">
              <Play className="w-8 h-8 fill-black translate-x-0.5" />
            </div>
          </div>
        )}
      </div>

      {/* Custom Urban Transit Timeline Scrubber & Milestone Ticks */}
      <div className="px-6 pt-5 pb-2 bg-slate-900 border-t border-slate-800">
        <div className="relative w-full">
          {/* Milestone markers along scrubber */}
          <div className="relative w-full h-5 mb-1">
            {MILESTONES.map((m) => (
              <button
                key={m.label}
                onClick={() => jumpToMilestone(m.pct)}
                style={{ left: `${m.pct * 100}%` }}
                className="absolute -translate-x-1/2 top-0 group/tick flex flex-col items-center focus:outline-none"
              >
                <div
                  className={`w-0.5 h-2 transition-colors ${
                    progress >= m.pct ? "bg-cyan-400" : "bg-slate-700"
                  } group-hover/tick:bg-white`}
                />
                <span className="text-[9px] font-mono tracking-wider text-slate-500 uppercase mt-0.5 whitespace-nowrap group-hover/tick:text-slate-200 transition-colors">
                  {m.label}
                </span>
              </button>
            ))}
          </div>

          {/* Range Scrubber */}
          <input
            type="range"
            min="0"
            max="1"
            step="0.001"
            value={progress}
            onChange={handleScrub}
            className="w-full h-2 bg-slate-800 rounded-none appearance-none cursor-pointer accent-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 border border-slate-700"
          />
        </div>

        {/* Milestone Time Readouts */}
        <div className="flex justify-between text-[10px] font-mono text-slate-500 pt-1 pb-2">
          <span>3:30 AM (LAUNCH)</span>
          <span className="hidden sm:inline">12:00 PM (MIDDAY)</span>
          <span>12:57 AM (FINAL RUN)</span>
        </div>
      </div>

      {/* Custom Control Bar */}
      <div className="flex flex-wrap items-center justify-between px-6 py-4 bg-slate-950 border-t border-slate-800 gap-4">
        {/* Left: Play / Pause & Volume */}
        <div className="flex items-center space-x-3">
          <button
            onClick={togglePlay}
            className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
          </button>

          <button
            onClick={toggleMute}
            className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => jumpToMilestone(0)}
            className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all hidden sm:block"
            title="Restart to 3:30 AM"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Center: Transit Mode Color Legends */}
        <div className="hidden lg:flex items-center space-x-4 text-[11px] font-mono text-slate-400">
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-none bg-sky-400 inline-block shadow-[1px_1px_0px_0px_#000]"></span>
            <span>BUS</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-none bg-emerald-500 inline-block shadow-[1px_1px_0px_0px_#000]"></span>
            <span>VALLEY LRT</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-none bg-blue-500 inline-block shadow-[1px_1px_0px_0px_#000]"></span>
            <span>CAPITAL LRT</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-none bg-rose-500 inline-block shadow-[1px_1px_0px_0px_#000]"></span>
            <span>METRO LRT</span>
          </div>
        </div>

        {/* Right: Speed Presets & Fullscreen */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center bg-slate-900 border border-slate-700 p-0.5 shadow-[2px_2px_0px_0px_#000]">
            {[0.5, 1, 2].map((speed) => (
              <button
                key={speed}
                onClick={() => handleSpeedChange(speed)}
                className={`px-2.5 py-1 text-xs font-mono font-bold transition-all ${
                  playbackRate === speed
                    ? "bg-white text-black shadow-[1px_1px_0px_0px_#000]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>

          <button
            onClick={toggleFullscreen}
            className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition-all"
            title="Toggle Fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
