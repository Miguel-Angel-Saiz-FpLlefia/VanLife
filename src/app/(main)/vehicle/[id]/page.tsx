import Link from "next/link";

export default async function Vehicle({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="pt-20">
      {/* Breadcrumbs & Heading Section */}
      <section className="px-margin pt-12 pb-6">
        <div className="mb-4 flex items-center gap-2 text-primary font-label-sm uppercase tracking-widest">
          <Link href="/fleet" className="hover:underline">
            Vans
          </Link>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span className="text-on-surface-variant">4x4 Luxury</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-display-xl text-display-xl text-white mb-4 capitalize">
              {id.replace(/-/g, " ")}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              A masterclass in rugged luxury, designed for those who find peace in the most
              remote corners of the world.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-1 text-primary">
                <span
                  className="material-symbols-outlined fill-1 text-xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span className="font-bold text-lg">4.9</span>
              </div>
              <span className="text-on-surface-variant text-xs uppercase tracking-tighter">
                128 Reviews
              </span>
            </div>
            <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/5 transition-colors">
              <span className="material-symbols-outlined text-white">share</span>
            </button>
            <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/5 transition-colors">
              <span className="material-symbols-outlined text-white">favorite</span>
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="px-margin py-md">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter h-[500px] md:h-[650px]">
          {/* Main Large Image */}
          <div className="md:col-span-8 relative rounded-xl overflow-hidden group">
            <img
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              alt="Matte black luxury campervan parked on a rocky mountain edge"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKLxOsEEdWIvvNM6Mg5q708nkkQem0iPOpwUvrUaHDW-QMXV9Y4QBJDo22UGupdm674PJ8XeGm9z8vtgXmGuFlWxT2ThjzgCtV0fbWpqFQ2jdC3AX1j5urceYousLMSsMQQUkEpqnmamdGVYyAWlF32LeZgkmBLL_3eBKbY2T1djNyhy1qtRsFf2RkwD1-zX2yqCx1p6oTlQadfpCii8LL2OgXZI3vRtrbRAyKDcbuDNaZGb6JhKwYTzZaSY80E_RClRk3ZnFJhkg"
            />
          </div>
          {/* Detail Grid */}
          <div className="md:col-span-4 grid grid-rows-2 gap-gutter h-full">
            <div className="rounded-xl overflow-hidden relative group">
              <img
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                alt="Interior of a modern campervan with warm walnut wood paneling"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtabhxsGdBEzar4OX72QOGN70gdHRZ4shwtUmuYhMGkp-fvCc7rxKYEqQyqHtxTExkeaV_CxXx5IJFpwf8o0KsmqTInFL_RqYhpu5MF9d4ru8cUy7fCvFGD42PxE5E8uFlAxeN3C-T5Hx5MwnbNycY0_RG7zU8a7nwIzqS7Lc-ykt1QShDKU1z_6fZ9SORxHkEYyEydlGmaRlKRRZ8BP7YH8LgSJgw9SBKWeihK6ECXl6AIlwqkLzFH6FC6x0KlqoMeKaAs4DCpl4"
              />
            </div>
            <div className="rounded-xl overflow-hidden relative group">
              <img
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                alt="Night view from inside campervan looking through a panoramic roof window"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC57SnQCSIes2o13FVLQRYzaCcoztJNQ6xG8XMKKiFudvfJxn58Z6gcUJdQ-48sm8t6NUARXspBpWqrQoNn2nZ2lFAbTcWxu3vwHZsXdSQaOqGJpvBD2w1MEWL2hVH7jmN8pEMQvfQT5ZUOZNNZt_SWzrn_yK9dG_uI1a0Apkp7oYoEV119AQsjfVTwaKogncul5rGLTNgFNwRE5wvBO63PImIvHeDiLrhrWjeieG64wC2b_KeS0xMRYNXgirfOi0EnRqhaaZEAzwY"
              />
              {/* Show more button */}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-6 py-2 rounded-full font-bold uppercase tracking-widest text-xs">
                  View all photos
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Specs Bar */}
      <section className="px-margin relative">
        <div className="glass-panel rounded-xl px-12 py-8 flex flex-wrap justify-between items-center gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-primary text-3xl">
              groups
            </span>
            <div>
              <p className="font-label-sm text-label-sm text-secondary uppercase opacity-60">
                Capacity
              </p>
              <p className="font-headline-md text-headline-md text-on-background">
                Sleeps 4
              </p>
            </div>
          </div>
          <div className="w-px h-12 bg-white/10 hidden lg:block"></div>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-primary text-3xl">
              settings
            </span>
            <div>
              <p className="font-label-sm text-label-sm text-secondary uppercase opacity-60">
                Transmission
              </p>
              <p className="font-headline-md text-headline-md text-on-background">
                Automatic
              </p>
            </div>
          </div>
          <div className="w-px h-12 bg-white/10 hidden lg:block"></div>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-primary text-3xl">
              electric_car
            </span>
            <div>
              <p className="font-label-sm text-label-sm text-secondary uppercase opacity-60">
                Engine
              </p>
              <p className="font-headline-md text-headline-md text-on-background">
                Diesel Hybrid
              </p>
            </div>
          </div>
          <div className="w-px h-12 bg-white/10 hidden lg:block"></div>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-primary text-3xl">star</span>
            <div>
              <p className="font-label-sm text-label-sm text-secondary uppercase opacity-60">
                Connectivity
              </p>
              <p className="font-headline-md text-headline-md text-on-background">
                Starlink Web
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="px-margin py-xl grid grid-cols-1 lg:grid-cols-12 gap-xl">
        {/* Left Column: Narrative & Details */}
        <div className="lg:col-span-8 space-y-xl">
          {/* Product Narrative */}
          <div className="space-y-6">
            <h2 className="font-headline-lg text-headline-lg text-white border-l-4 border-primary pl-6">
              The Soul of Exploration
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              Born from the need for absolute autonomy, this vessel isn't just a vehicle—it's
              a fortress for the modern explorer. Built on a reinforced 4x4 chassis and
              wrapped in a stealth-matte finish, this unit was designed to traverse the
              Icelandic highlands and the Sahara dunes with equal composure.
            </p>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              Inside, the 'Midnight Lodge' aesthetic combines brushed titanium accents with
              sustainable bamboo surfaces. Every square inch has been optimized by
              aeronautical engineers to ensure that while you are off the grid, your comfort
              remains uncompromisingly high-end.
            </p>
          </div>
          {/* Detailed Specs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {/* Tech Column 1 */}
            <div className="glass-panel p-8 rounded-xl space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-primary">restaurant</span>
                <h3 className="font-headline-md text-headline-md text-white">
                  Kitchen &amp; Dining
                </h3>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="text-on-surface-variant opacity-80">Cooktop</span>
                  <span className="font-bold text-on-background">Dual Induction</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="text-on-surface-variant opacity-80">Refrigeration</span>
                  <span className="font-bold text-on-background">
                    85L Compressor Fridge
                  </span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="text-on-surface-variant opacity-80">Water</span>
                  <span className="font-bold text-on-background">
                    120L Fresh / 60L Grey
                  </span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-on-surface-variant opacity-80">Espresso</span>
                  <span className="font-bold text-on-background">Built-in Jura ENA 4</span>
                </li>
              </ul>
            </div>
            {/* Tech Column 2 */}
            <div className="glass-panel p-8 rounded-xl space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-primary">bolt</span>
                <h3 className="font-headline-md text-headline-md text-white">
                  Off-Grid Power
                </h3>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="text-on-surface-variant opacity-80">Battery Bank</span>
                  <span className="font-bold text-on-background">
                    600Ah Lithium Smart
                  </span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="text-on-surface-variant opacity-80">Solar Input</span>
                  <span className="font-bold text-on-background">
                    540W Walk-on Panels
                  </span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-3">
                  <span className="text-on-surface-variant opacity-80">Inverter</span>
                  <span className="font-bold text-on-background">3000W Pure Sine</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-on-surface-variant opacity-80">Monitoring</span>
                  <span className="font-bold text-on-background">
                    Victron Touch Control
                  </span>
                </li>
              </ul>
            </div>
          </div>
          {/* Community Reviews */}
          <div className="space-y-8">
            <div className="flex justify-between items-end">
              <h2 className="font-headline-lg text-headline-lg text-white">
                Guest Stories
              </h2>
              <div className="flex items-center gap-2 text-primary">
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span className="font-headline-md">4.9</span>
                <span className="text-on-surface-variant font-label-sm">
                  (128 Reviews)
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              {/* Review 1 */}
              <div className="glass-panel p-6 rounded-xl space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    className="w-12 h-12 rounded-full object-cover border border-primary/30"
                    alt="Portrait of a male traveler"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCx_cfE454kXNRgqsNY4oHAWeEgivALTVe44Egks_oEZdjiCwg9FNjZutOv0upOVj1whFnd2wCv83sAM_NTSdMOAG4MYJ9av5oYjT034XqfpYyxq0hhO57VizY5TGxx-tqmsFYPQjbg__hzCh_b_bxp4ImdbUywdVwiMhvMlA32o8mixy7MqkcOdmuxOSIZJkWmmAQDOlbWutXMjwB3A-nzzoOplqSwlWzJY8Q_CDWU7vuDks2Za8-Msfsfs54Id8Ldab7s4CtL-ME"
                  />
                  <div>
                    <h4 className="font-headline-md text-body-md text-white">
                      Marcus Thorne
                    </h4>
                    <div className="flex text-primary">
                      <span
                        className="material-symbols-outlined text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span
                        className="material-symbols-outlined text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span
                        className="material-symbols-outlined text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span
                        className="material-symbols-outlined text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span
                        className="material-symbols-outlined text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-on-surface-variant font-body-md italic leading-relaxed">
                  "Changed how we see the Pacific Northwest. Having Starlink while parked on
                  a cliffside was a game changer for my remote work."
                </p>
              </div>
              {/* Review 2 */}
              <div className="glass-panel p-6 rounded-xl space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    className="w-12 h-12 rounded-full object-cover border border-primary/30"
                    alt="Portrait of a woman smiling"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuADNi50B_GKRZAyvwMfW-Xqp4AIJMttQHx8zsC_C8PUgEdDPBqX8nRpGrfxsCZv4QRUi7Hy1_PhFeNgZgGhixhgujs8-Uv9d1kNabk1gM_hTAVbDsUnP9aVsOwfCPVUm8iTI4U2o5V7m4iMIyjt-nsMGrhxkNCimkky9Q95l--R0G2JnNO7LSBuLAchMaNCJ-5CB96Uowt2Fe0D_I5w9Zdu45ieJ_kORhmVO3hybxR821oTft-QCis6004ArhsQ-VvAygzjaRwE6zI"
                  />
                  <div>
                    <h4 className="font-headline-md text-body-md text-white">
                      Elena Rodriguez
                    </h4>
                    <div className="flex text-primary">
                      <span
                        className="material-symbols-outlined text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span
                        className="material-symbols-outlined text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span
                        className="material-symbols-outlined text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span
                        className="material-symbols-outlined text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span
                        className="material-symbols-outlined text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-on-surface-variant font-body-md italic leading-relaxed">
                  "Absolute luxury. The induction stove and the 600Ah battery system meant
                  we never had to worry about power, even in the middle of Zion."
                </p>
              </div>
            </div>
            {/* Post Review Warning */}
            <div className="p-6 rounded-xl border border-dashed border-white/20 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-error text-3xl">
                  lock
                </span>
                <p className="text-on-surface-variant">
                  You must be logged in to post a review about your experience.
                </p>
              </div>
              <Link
                href="/login"
                className="text-primary font-headline-md text-body-md border border-primary px-6 py-2 rounded-lg hover:bg-primary/10 transition-colors"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
        {/* Right Column: Booking Widget */}
        <div className="lg:col-span-4">
          <div className="sticky top-32 glass-panel p-8 rounded-2xl shadow-inner-light">
            <div className="flex justify-between items-baseline mb-8">
              <span className="text-white font-display-xl text-[32px]">$285</span>
              <span className="text-on-surface-variant font-body-lg">/ night</span>
            </div>
            <div className="space-y-4 mb-8">
              <div className="grid grid-cols-2 gap-0 border border-white/10 rounded-xl overflow-hidden">
                <div className="p-4 border-r border-white/10 hover:bg-white/5 transition-colors cursor-pointer">
                  <label className="block text-[10px] uppercase tracking-widest text-primary font-bold mb-1">
                    Check-in
                  </label>
                  <span className="text-white text-sm">Oct 12, 2024</span>
                </div>
                <div className="p-4 hover:bg-white/5 transition-colors cursor-pointer">
                  <label className="block text-[10px] uppercase tracking-widest text-primary font-bold mb-1">
                    Check-out
                  </label>
                  <span className="text-white text-sm">Oct 19, 2024</span>
                </div>
              </div>
              <div className="p-4 border border-white/10 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                <label className="block text-[10px] uppercase tracking-widest text-primary font-bold mb-1">
                  Travelers
                </label>
                <div className="flex justify-between items-center">
                  <span className="text-white text-sm">2 Adults, 1 Pet</span>
                  <span className="material-symbols-outlined text-on-surface-variant">
                    expand_more
                  </span>
                </div>
              </div>
            </div>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-on-surface-variant">
                <span>$285 x 7 nights</span>
                <span className="text-white">$1,995</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Preparation fee</span>
                <span className="text-white">$150</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Insurance coverage</span>
                <span className="text-white">$85</span>
              </div>
              <div className="h-px bg-white/10 my-4"></div>
              <div className="flex justify-between items-center text-white font-headline-md">
                <span>Total</span>
                <span className="text-primary text-2xl">$2,230</span>
              </div>
            </div>
            <Link
              href="/book-now"
              className="w-full bg-primary text-on-primary font-headline-md py-4 rounded-xl hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              Reserve Your Adventure
              <span className="material-symbols-outlined">trending_flat</span>
            </Link>
            <p className="text-center text-on-surface-variant text-[12px] mt-4 opacity-60 italic">
              You won't be charged yet
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
