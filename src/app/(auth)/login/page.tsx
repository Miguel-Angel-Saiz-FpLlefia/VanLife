import Link from "next/link";

export default function Login() {
  return (
    <main className="relative min-h-screen w-full flex-1 flex items-center justify-center p-6 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="fixed inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=2000&auto=format&fit=crop')",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-transparent"></div>
      </div>
      {/* Main Login Card */}
      <div className="relative z-10 w-full max-w-md">
        {/* Branding Anchor */}
        <div className="mb-10 text-center">
          <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-widest uppercase mb-2">
            NOMAD
          </h1>
          <p className="font-label-sm text-label-sm text-primary uppercase tracking-[0.2em]">
            Start Your Journey
          </p>
        </div>
        {/* Glassmorphism Container */}
        <div className="bg-surface-container/30 backdrop-blur-xl border border-white/10 rounded-xl p-8 shadow-2xl">
          <form className="space-y-6">
            <div className="space-y-2">
              <label
                className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider"
                htmlFor="email"
              >
                Email Address
              </label>
              <div className="relative">
                <span
                  className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary opacity-70"
                  data-icon="mail"
                >
                  mail
                </span>
                <input
                  className="w-full bg-background/50 border border-outline-variant rounded-lg py-4 pl-12 pr-4 text-on-surface focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none placeholder:text-outline/50"
                  id="email"
                  placeholder="nomad@explore.com"
                  type="email"
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label
                  className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider"
                  htmlFor="password"
                >
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="font-label-sm text-label-sm text-primary hover:text-primary-fixed transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <span
                  className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary opacity-70"
                  data-icon="lock"
                >
                  lock
                </span>
                <input
                  className="w-full bg-background/50 border border-outline-variant rounded-lg py-4 pl-12 pr-4 text-on-surface focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none placeholder:text-outline/50"
                  id="password"
                  placeholder="••••••••"
                  type="password"
                />
              </div>
            </div>
            <button
              className="w-full bg-primary hover:bg-primary-fixed text-on-primary font-headline-md text-headline-md py-4 rounded-lg shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
              type="submit"
            >
              Log In
              <span
                className="material-symbols-outlined group-hover:translate-x-1 transition-transform"
                data-icon="arrow_forward"
              >
                arrow_forward
              </span>
            </button>
          </form>
          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="font-body-md text-body-md text-on-surface-variant mb-4">
              New to the wild?
            </p>
            <Link
              href="/sign-up"
              className="inline-block w-full border border-primary/30 hover:border-primary bg-white/5 hover:bg-white/10 text-on-surface font-label-sm text-label-sm py-4 rounded-lg uppercase tracking-widest transition-all"
            >
              Create an Account
            </Link>
          </div>

          {/* Social Login / Trust */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="flex items-center gap-4 w-full">
              <div className="h-[1px] bg-white/10 flex-grow"></div>
              <span className="font-label-sm text-label-sm text-outline uppercase">
                Or join with
              </span>
              <div className="h-[1px] bg-white/10 flex-grow"></div>
            </div>
            <div className="flex gap-4">
              <button className="p-4 bg-surface-container/40 border border-white/5 rounded-full hover:bg-surface-container-high transition-colors group">
                <svg
                  className="w-6 h-6 text-on-surface-variant group-hover:text-primary transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-2.108 4.352-1.552 1.552-3.8 3.04-7.732 3.04-6.192 0-11.04-5.056-11.04-11.2s4.848-11.2 11.04-11.2c3.344 0 5.864 1.288 7.68 2.968l2.312-2.312c-2.08-1.952-4.88-3.464-9.992-3.464-8.832 0-16 7.168-16 16s7.168 16 16 16c4.768 0 8.352-1.568 11.136-4.48 2.88-2.88 3.808-6.912 3.808-10.352 0-.992-.08-1.92-.256-2.8h-14.688z"></path>
                </svg>
              </button>
              <button className="p-4 bg-surface-container/40 border border-white/5 rounded-full hover:bg-surface-container-high transition-colors group">
                <svg
                  className="w-6 h-6 text-on-surface-variant group-hover:text-primary transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
