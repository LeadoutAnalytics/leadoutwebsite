import Link from "next/link";
import Image from "next/image";

interface HeaderProps {
  compact?: boolean;
}

export default function Header({ compact = false }: HeaderProps) {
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
          <Link href="/" className="text-black hover:text-black transition-colors">
            HOME
          </Link>
          <Link href="/project-index" className="hover:text-black transition-colors">
            PROJECT INDEX
          </Link>
          <Link href="/about" className="hover:text-black transition-colors">
            ABOUT US
          </Link>
        </nav>
      </div>

      {/* Hero Headline Section with bold Swiss proportions and integrated logo mark */}
      <div className={`max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 ${compact ? "pt-4 pb-4" : "pt-12 sm:pt-16 pb-8 sm:pb-12"}`}>
        <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
          <div>
            <h1
              className={`${
                compact
                  ? "text-2xl sm:text-3xl md:text-4xl"
                  : "text-5xl sm:text-6xl lg:text-7xl xl:text-8xl"
              } font-black tracking-tighter text-black leading-none`}
            >
              Leadout Analytics
            </h1>
            {!compact && (
              <p className="mt-3 md:mt-4 text-lg sm:text-xl md:text-2xl font-normal text-neutral-500 tracking-tight">
                Data Dads doing Data Things
              </p>
            )}
          </div>
          <div className="relative shrink-0 flex items-center">
            <Image
              src="/leadout-mark-removebg-preview.png"
              alt="Leadout Mark"
              width={120}
              height={120}
              priority
              className={`${compact ? "h-8 sm:h-10 md:h-12" : "h-12 sm:h-16 md:h-20 lg:h-24 xl:h-28"} w-auto object-contain`}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
