import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="w-full bg-white text-black">
      {/* Top micro-nav matching exact Swiss layout */}
      <div className="max-w-7xl mx-auto px-6 pt-8 pb-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center hover:opacity-80 transition-opacity"
        >
          <Image
            src="/logo.jpg"
            alt="Leadout Analytics"
            width={120}
            height={50}
            priority
            className="h-10 w-auto object-contain"
          />
        </Link>

        <nav className="flex items-center space-x-10 text-xs font-semibold text-neutral-500 tracking-widest uppercase">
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

      {/* Hero Headline Section with bold Swiss proportions */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-black leading-none">
          Leadout Analytics
        </h1>
        <p className="mt-4 text-xl md:text-2xl font-normal text-neutral-500 tracking-tight">
          Data Dads doing Data Things
        </p>
      </div>
    </header>
  );
}
