import Link from "next/link";

export function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-zinc-950/30 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/60">
      <div className="flex justify-between items-center h-20 px-8 max-w-[1440px] mx-auto font-['Space_Grotesk'] tracking-tight">
        <Link href="/" className="text-2xl font-bold tracking-tighter text-white">
          NOMAD
        </Link>
        <nav className="hidden md:flex items-center gap-base">
          <Link
            href="/fleet"
            className="px-md py-sm text-[#139A9A] border-b-2 border-[#139A9A] pb-1 hover:text-white hover:bg-white/5 transition-all duration-300"
          >
            Explore Fleet
          </Link>
          <Link
            href="/book-now"
            className="px-md py-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-all duration-300"
          >
            How It Works
          </Link>
          <Link
            href="/fleet"
            className="px-md py-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-all duration-300"
          >
            Destinations
          </Link>
          <Link
            href="/about"
            className="px-md py-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-all duration-300"
          >
            Journal
          </Link>
        </nav>
        <div className="flex items-center gap-md">
          <Link
            href="/login"
            className="hidden md:block text-zinc-400 hover:text-white transition-all duration-300 text-label-sm"
          >
            Log In
          </Link>
          <Link
            href="/book-now"
            className="bg-[#139A9A] text-on-primary-container px-lg py-sm rounded-full font-bold active:scale-95 transition-transform"
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}
