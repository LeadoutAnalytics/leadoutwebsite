"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface HeaderProps {
  compact?: boolean;
}

export default function Header({ compact = false }: HeaderProps) {
  const pathname = usePathname();
  const navLinkClass = (href: string) =>
    pathname === href
      ? "text-black transition-colors"
      : "hover:text-black transition-colors";
  return (
    <header className="w-full bg-white text-black">
      {/* Top micro-nav matching exact Swiss layout */}
      <div className={`max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 ${compact ? "pt-4 pb-2" : "pt-8 pb-4"} flex items-center justify-between`}>
        <Link
          href="/"
          className="text-xs font-black tracking-widest uppercase hover:opacity-70 transition-opacity"
        >
          LEADOUT ANALYTICS
        </Link>

        <nav className="flex items-center space-x-8 sm:space-x-10 text-xs font-semibold text-neutral-500 tracking-widest uppercase">
          <Link href="/" className={navLinkClass("/")}>
            HOME
          </Link>
          <Link href="/project-index" className={navLinkClass("/project-index")}>
            PROJECT INDEX
          </Link>
          <Link href="/about" className={navLinkClass("/about")}>
            ABOUT US
          </Link>
        </nav>
      </div>

      {/* Hero Headline Section with kinetic Pelotón Leadout hover animation */}
      <div className={`max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 ${compact ? "pt-4 pb-4" : "pt-12 sm:pt-16 pb-8 sm:pb-12"}`}>
        <Link
          href="/"
          className="group inline-flex items-center gap-4 sm:gap-6 md:gap-8 cursor-pointer select-none"
        >
          <div>
            {compact ? (
              <span className="block text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-black leading-none transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                Leadout Analytics
              </span>
            ) : (
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-black leading-none transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                Leadout Analytics
              </h1>
            )}
          </div>
          <div className="relative shrink-0 flex items-center transition-all duration-300 ease-out group-hover:translate-x-3 group-hover:-translate-y-1.5 group-hover:scale-105">
            <Image
              src="/leadout-mark-removebg-preview.png"
              alt="Leadout Mark"
              width={120}
              height={120}
              priority
              className={`${compact ? "h-8 sm:h-10 md:h-12" : "h-12 sm:h-16 md:h-20 lg:h-24 xl:h-28"} w-auto object-contain transition-opacity duration-300 group-hover:drop-shadow-sm`}
            />
          </div>
        </Link>
      </div>
    </header>
  );
}
