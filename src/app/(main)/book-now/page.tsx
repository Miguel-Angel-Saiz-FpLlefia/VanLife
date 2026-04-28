import Link from "next/link";

export default function BookNow() {
  return (
    <main className="pt-32 pb-20 px-6 max-w-[1440px] mx-auto">
      <div className="mb-12">
        <h1 className="font-headline-lg text-headline-lg text-on-surface mb-2">
          Reserva Ara
        </h1>
        <p className="text-on-surface-variant font-body-lg">
          Begin your journey into the wild. Complete the details below.
        </p>
      </div>

      {/* Multi-Step Stepper */}
      <div className="flex items-center gap-4 mb-16 overflow-x-auto pb-4 scrollbar-hide">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold">
            1
          </div>
          <span className="font-label-sm text-primary">Vehicle selection</span>
        </div>
        <div className="h-px w-12 bg-outline-variant"></div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-bold">
            2
          </div>
          <span className="font-label-sm text-on-surface-variant">Dates &amp; Extras</span>
        </div>
        <div className="h-px w-12 bg-outline-variant"></div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-bold">
            3
          </div>
          <span className="font-label-sm text-on-surface-variant">Personal Info</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Form Content Area */}
        <div className="lg:col-span-8 space-y-12">
          {/* Section: Select Vehicle */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-md text-headline-md text-primary">
                Choose Your Vessel
              </h2>
              <span className="font-label-sm text-on-surface-variant">
                3 Models Available
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Vehicle Card Active */}
              <div className="glass-panel rounded-xl overflow-hidden ring-2 ring-primary relative group">
                <div className="absolute top-4 right-4 z-10 bg-primary text-on-primary px-3 py-1 rounded-full font-label-sm">
                  SELECTED
                </div>
                <div className="aspect-video w-full bg-surface-container-highest overflow-hidden">
                  <img
                    alt="Camper Van"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3v7McXWbXUadyH5B7KFTVsrb0NC6_Ftjbx9uG8cHfSiUvAuRrtVeRQDlDBix9bW2fLjWWjk--FSil6X7HPurLtSRIqffTC6ofSFW_SjNLPTRUONvY3_SEgAAVPvTOE3GVeyAI4VIeugX7jcuUYQPhrvGrBbOWqhw1L3zSJGOwVv_x6h0EBTVnPFvzCBly-VD6nApQqHwtp5o9PNlzfEGR_umdXp1Qd3eyLDDvYbnEZ70Y7a2XeogpkK7ELWo9yVliNPn6S3CmK1c"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-headline-md text-xl mb-2 text-on-surface">
                    The Horizon Peak
                  </h3>
                  <p className="text-on-surface-variant text-sm mb-4">
                    Perfect for couples seeking off-grid serenity without compromise.
                  </p>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-1 text-on-surface-variant">
                      <span className="material-symbols-outlined text-sm">person</span>
                      <span className="text-xs font-label-sm">Sleeps 2</span>
                    </div>
                    <div className="flex items-center gap-1 text-on-surface-variant">
                      <span className="material-symbols-outlined text-sm">bolt</span>
                      <span className="text-xs font-label-sm">Solar Power</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vehicle Card */}
              <div className="glass-panel rounded-xl overflow-hidden hover:border-primary/50 transition-colors group">
                <div className="aspect-video w-full bg-surface-container-highest overflow-hidden">
                  <img
                    alt="Family Van"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFhw8aNGiIhuZTgeoY8KIv9vT1cL3oaXhJ9cq02JKENq37t4GOb39m3do594_u8sjZHfzfk0fQpVM9KDxglfopeoIFtDWHRsQyeXCY58iz-QQFPZCcJAbXmz2FM-_L5J6R56xPB0-3yBJPbn29oosbbC4mSAfeOSVZNclj6Se5LnKIgfvVuttrnJvIgc9HkZgPX-EIO8Zy8erJ1bTK-t_YZxaBJZ9kCMA1OEu4AjPeDblZ2q-Mm3qftaZUxtWfCD5WThKMvvrTdnw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-headline-md text-xl mb-2 text-on-surface">
                    Wilderness Suite
                  </h3>
                  <p className="text-on-surface-variant text-sm mb-4">
                    The ultimate family expedition vehicle with expanded living quarters.
                  </p>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-1 text-on-surface-variant">
                      <span className="material-symbols-outlined text-sm">person</span>
                      <span className="text-xs font-label-sm">Sleeps 4</span>
                    </div>
                    <div className="flex items-center gap-1 text-on-surface-variant">
                      <span className="material-symbols-outlined text-sm">wifi</span>
                      <span className="text-xs font-label-sm">Starlink</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section: Options */}
          <section className="glass-panel p-8 rounded-2xl space-y-8">
            <h2 className="font-headline-md text-headline-md text-primary">
              Travel Extras
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="flex flex-col items-center p-6 rounded-xl border border-outline-variant hover:bg-white/5 transition-all">
                <span className="material-symbols-outlined text-4xl mb-3 text-tertiary">
                  pedal_bike
                </span>
                <span className="font-label-sm text-on-surface">Mountain Bikes</span>
                <span className="text-xs text-on-surface-variant">+$45 / day</span>
              </button>
              <button className="flex flex-col items-center p-6 rounded-xl border border-primary bg-primary/10 transition-all">
                <span className="material-symbols-outlined text-4xl mb-3 text-primary">
                  outdoor_grill
                </span>
                <span className="font-label-sm text-on-surface">Camp Kitchen Pro</span>
                <span className="text-xs text-on-surface-variant">+$20 / day</span>
              </button>
              <button className="flex flex-col items-center p-6 rounded-xl border border-outline-variant hover:bg-white/5 transition-all">
                <span className="material-symbols-outlined text-4xl mb-3 text-tertiary">
                  pets
                </span>
                <span className="font-label-sm text-on-surface">Pet Explorer Kit</span>
                <span className="text-xs text-on-surface-variant">+$15 / day</span>
              </button>
            </div>
          </section>

          <div className="flex justify-between items-center pt-8 border-t border-white/5">
            <Link
              href="/fleet"
              className="text-on-surface-variant font-label-sm flex items-center gap-2 hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined">arrow_back</span>
              Back to Catalog
            </Link>
            <button className="bg-primary text-on-primary px-12 py-4 rounded-full font-label-sm font-bold uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-primary/20">
              Proceed to Checkout
            </button>
          </div>
        </div>

        {/* Booking Summary Sidebar */}
        <aside className="lg:col-span-4">
          <div className="glass-panel p-8 rounded-2xl sticky top-32 space-y-8 border-t border-white/10">
            <h3 className="font-headline-md text-2xl text-on-surface">
              Booking Summary
            </h3>
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-label-sm text-primary uppercase">Vehicle</p>
                  <p className="text-on-surface">The Horizon Peak</p>
                </div>
                <p className="font-bold text-on-surface">$185 / night</p>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-label-sm text-primary uppercase">Duration</p>
                  <p className="text-on-surface">May 12 — May 18, 2024</p>
                  <p className="text-xs text-on-surface-variant">6 Nights total</p>
                </div>
                <p className="font-bold text-on-surface">$1,110</p>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-label-sm text-primary uppercase">Add-ons</p>
                  <p className="text-on-surface">Camp Kitchen Pro</p>
                </div>
                <p className="font-bold text-on-surface">$120</p>
              </div>
              <div className="pt-6 border-t border-white/10 space-y-4">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Cleaning Fee</span>
                  <span>$75</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Service Fee</span>
                  <span>$42</span>
                </div>
                <div className="flex justify-between text-on-surface font-bold text-2xl pt-4">
                  <span>Total</span>
                  <span className="text-primary">$1,347</span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container p-4 rounded-lg flex gap-4 items-start border border-white/5">
              <span className="material-symbols-outlined text-tertiary">
                verified_user
              </span>
              <div>
                <p className="text-xs font-bold text-on-surface uppercase mb-1">
                  Nomad Assurance
                </p>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                  Full coverage insurance and 24/7 roadside assistance included in your
                  quote.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
