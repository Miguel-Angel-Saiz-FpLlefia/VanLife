import Link from "next/link";

export default function SignUp() {
  return (
    <main className="relative min-h-screen w-full flex-1 flex items-center justify-center p-6 overflow-hidden">
      {/* Hero Background Wrapper */}
      <div className="fixed inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?q=80&w=2000&auto=format&fit=crop')",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-transparent"></div>
      </div>

      {/* Main Registration Content */}
      <div className="relative z-10 w-full max-w-lg">
        {/* Registration Header (Minimalist Branding) */}
        <div className="mb-10 text-center">
          <h1 className="font-headline-lg text-headline-lg text-white mb-2 uppercase tracking-widest">
            WilderVans
          </h1>
          <p className="font-label-sm text-label-sm text-primary uppercase tracking-[0.2em]">
            Create Account
          </p>
        </div>

        {/* Glassmorphism Signup Card */}
        <div className="glass-panel rounded-xl p-8 md:p-12 shadow-2xl bg-surface-container/30 backdrop-blur-xl border border-white/10">
          <form className="space-y-6">
            {/* Full Name */}
            <div className="space-y-2">
              <label
                className="font-label-sm text-label-sm text-on-surface uppercase opacity-70 block"
                htmlFor="fullname"
              >
                Full Name
              </label>
              <div className="relative">
                <span
                  className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl"
                  data-icon="person"
                >
                  person
                </span>
                <input
                  className="w-full bg-surface-container-highest/30 border border-outline-variant rounded-lg py-4 pl-12 pr-4 text-white placeholder-outline focus:ring-2 focus:ring-primary focus:border-transparent transition-all input-glow outline-none font-body-md"
                  id="fullname"
                  placeholder="John Doe"
                  type="text"
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="space-y-2">
              <label
                className="font-label-sm text-label-sm text-on-surface uppercase opacity-70 block"
                htmlFor="email"
              >
                Email Address
              </label>
              <div className="relative">
                <span
                  className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl"
                  data-icon="mail"
                >
                  mail
                </span>
                <input
                  className="w-full bg-surface-container-highest/30 border border-outline-variant rounded-lg py-4 pl-12 pr-4 text-white placeholder-outline focus:ring-2 focus:ring-primary focus:border-transparent transition-all input-glow outline-none font-body-md"
                  id="email"
                  placeholder="nomad@adventure.com"
                  type="email"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Password */}
              <div className="space-y-2">
                <label
                  className="font-label-sm text-label-sm text-on-surface uppercase opacity-70 block"
                  htmlFor="password"
                >
                  Password
                </label>
                <div className="relative">
                  <span
                    className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl"
                    data-icon="lock"
                  >
                    lock
                  </span>
                  <input
                    className="w-full bg-surface-container-highest/30 border border-outline-variant rounded-lg py-4 pl-12 pr-4 text-white placeholder-outline focus:ring-2 focus:ring-primary focus:border-transparent transition-all input-glow outline-none font-body-md"
                    id="password"
                    placeholder="••••••••"
                    type="password"
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label
                  className="font-label-sm text-label-sm text-on-surface uppercase opacity-70 block"
                  htmlFor="confirm-password"
                >
                  Confirm
                </label>
                <div className="relative">
                  <span
                    className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl"
                    data-icon="lock_reset"
                  >
                    lock_reset
                  </span>
                  <input
                    className="w-full bg-surface-container-highest/30 border border-outline-variant rounded-lg py-4 pl-12 pr-4 text-white placeholder-outline focus:ring-2 focus:ring-primary focus:border-transparent transition-all input-glow outline-none font-body-md"
                    id="confirm-password"
                    placeholder="••••••••"
                    type="password"
                  />
                </div>
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3 py-2">
              <input
                className="mt-1 w-5 h-5 rounded border-outline-variant bg-surface-container text-primary focus:ring-primary"
                id="terms"
                type="checkbox"
              />
              <label className="font-body-md text-sm text-on-surface-variant" htmlFor="terms">
                I agree to the WilderVans{" "}
                <Link href="/about" className="text-primary hover:underline transition-all">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/about" className="text-primary hover:underline transition-all">
                  Privacy Policy
                </Link>
                .
              </label>
            </div>

            {/* Sign Up Button */}
            <button
              className="w-full bg-primary text-on-primary font-headline-md py-5 rounded-lg hover:brightness-110 active:scale-[0.98] transition-all flex justify-center items-center gap-2 group"
              type="submit"
            >
              Sign Up
              <span
                className="material-symbols-outlined group-hover:translate-x-1 transition-transform"
                data-icon="arrow_forward"
              >
                arrow_forward
              </span>
            </button>
          </form>

          {/* Footer Links */}
          <div className="mt-10 pt-8 border-t border-white/5 text-center">
            <p className="font-body-md text-on-surface-variant mb-4">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-white font-semibold hover:text-primary transition-colors"
              >
                Log In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
