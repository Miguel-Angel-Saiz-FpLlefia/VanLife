import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full py-16 border-t border-white/5 bg-zinc-950 font-['Space_Grotesk'] text-sm uppercase tracking-widest">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <div className="text-xl font-black text-white mb-4">NOMAD</div>
          <p className="text-zinc-500 normal-case mb-md">
            © 2024 NOMAD Campervans. Built for the modern explorer.
          </p>
          <div className="flex gap-md">
            <Link
              href="/"
              className="text-zinc-500 hover:text-[#139A9A] transition-colors"
            >
              <span className="material-symbols-outlined" data-icon="public">
                public
              </span>
            </Link>
            <Link
              href="/"
              className="text-zinc-500 hover:text-[#139A9A] transition-colors"
            >
              <span className="material-symbols-outlined" data-icon="share">
                share
              </span>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-md md:justify-items-end">
          <div className="flex flex-col gap-sm">
            <Link
              href="/about"
              className="text-zinc-500 hover:text-[#139A9A] transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/about"
              className="text-zinc-500 hover:text-[#139A9A] transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
          <div className="flex flex-col gap-sm">
            <Link
              href="/fleet"
              className="text-zinc-500 hover:text-[#139A9A] transition-colors"
            >
              Fleet Locations
            </Link>
            <Link
              href="/contact"
              className="text-zinc-500 hover:text-[#139A9A] transition-colors"
            >
              Support Center
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
