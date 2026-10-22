import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-white text-black">
      {/* Top micro-nav matching exact Swiss screenshot layout */}
      <div className="max-w-7xl mx-auto px-6 pt-8 pb-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-xs font-black tracking-widest uppercase hover:opacity-70 transition-opacity"
        >
          LEADOUT ANALYTICS
        </Link>

        <nav className="flex items-center space-x-10 text-xs font-semibold text-neutral-500 tracking-wider">
          <Link href="/" className="text-black hover:text-black transition-colors">
            Home
          </Link>
          <Link href="/project-index" className="hover:text-black transition-colors">
            Project Index
          </Link>
          <Link href="/about" className="hover:text-black transition-colors">
            About Us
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
