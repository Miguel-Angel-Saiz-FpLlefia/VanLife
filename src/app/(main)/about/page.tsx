import Link from "next/link";

export default function About() {
  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="relative h-[819px] flex items-center justify-center overflow-hidden px-margin">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover brightness-50"
            alt="Cinematic wide shot of a modern camper van parked on a cliffside overlooking a misty mountain valley at twilight with soft ambient lighting"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQ-63CYHMdr6rJeLzvCTvE0X-_7zHf9cNy4Cw0JmJa4W9Vcch8IGBQ9sTq0ifL1_tAls1d5fWbhcd_YRudUgYzHvvqW4MEtFcziAIM6eaNYETVtf4iWS5riXc2yRqbczzmEBBrveu8mf2GuBI-AGe4aVEs88TZw4FSNtJf5c3wBWrQTy639uz8AvpGMwJl2Br0r9sC6U-iHYLSnUDfW6MjtCIfWmh3RTCpKU2fouwjy5KqiT1OaCERwTnHTI2p1DZHtD6Bxya4p6Q"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl">
          <h1 className="font-display-xl text-display-xl mb-md tracking-tight">
            Redefining the <span className="text-primary">Open Road.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg max-w-2xl mx-auto">
            NOMAD was born from a desire to escape the ordinary. We provide the vessels;
            you provide the destination.
          </p>
        </div>
      </section>

      {/* Our Mission: Bento Grid Layout */}
      <section className="max-w-[1440px] mx-auto px-margin py-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-8 glass-panel p-lg rounded-xl flex flex-col justify-between">
            <div>
              <span className="text-primary font-label-sm uppercase mb-sm block tracking-widest">
                Our Mission
              </span>
              <h2 className="font-headline-lg text-headline-lg mb-md">
                Empowering Freedom for the Modern Explorer
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                We believe that adventure shouldn't require sacrificing comfort. Our
                mission is to bridge the gap between rugged exploration and sophisticated
                living through meticulously designed mobile habitats.
              </p>
            </div>
            <div className="mt-lg grid grid-cols-3 gap-md">
              <div className="text-center">
                <div className="text-primary font-headline-md mb-xs">500+</div>
                <div className="text-on-surface-variant font-label-sm">Expeditions</div>
              </div>
              <div className="text-center">
                <div className="text-primary font-headline-md mb-xs">24/7</div>
                <div className="text-on-surface-variant font-label-sm">Support</div>
              </div>
              <div className="text-center">
                <div className="text-primary font-headline-md mb-xs">0</div>
                <div className="text-on-surface-variant font-label-sm">Limits</div>
              </div>
            </div>
          </div>
          <div className="md:col-span-4 h-[400px] md:h-auto overflow-hidden rounded-xl">
            <img
              className="w-full h-full object-cover"
              alt="Aerial view of jagged snow-capped mountain peaks piercing through a sea of clouds with sharp contrast and dramatic shadows"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6SyzMjyAPgTyvtKvk9vUAqU2g3S0JxCGafTCz9TYCft4nreoULxvVjIRGaVG55BM6JgSelqU4-1X-p6pVp3OeVZ_o00aDVcU5DO8J-dCoGCZRUq9udq0QZu-gFOaZt2nrByObeaLDY14kQU331kd6phFh748__1ez1ocIFqWurPX4OvZdwvHoh5_9-1Ih0K3sfKp9rOUS3qA0ZPJiFHQpgPUISnPCvMDHpUcEvnlZ3l5z0j56W9GZpJLzZT4TwkIdt7SwgIrRR9I"
            />
          </div>
        </div>
      </section>

      {/* The Founders: Asymmetric Layout */}
      <section className="max-w-[1440px] mx-auto px-margin py-xl overflow-hidden">
        <div className="flex flex-col md:flex-row items-center gap-xl">
          <div className="w-full md:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 glass-panel p-base rounded-xl rotate-[-2deg]">
              <img
                className="rounded-lg grayscale hover:grayscale-0 transition-all duration-700"
                alt="Two professional travelers standing beside a camper van in a lush forest clearing, dressed in high-end outdoor gear, smiling at the camera"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGODwvnuryYTKHZyKTXMo3nqfvQAVEA0LQ6HQibyhpWA-dn3izIloSuCeKSMzkHeGcm38meD3mHagarp4WQK0wai8fSFNFPKF8HSWaVO6GtqSpLo_4uEvH3FOMubIVYcA6P2nUxvtbWcj9anXXJeFuzB8HM4wJMNisfrm4ypUkijSd-2tN7gV9lnbODmtzU_WXZGrpDLTGUduI9UEeDO-sLqBs3YtxIk474ZPkPmIpIzXaQ7m626TrokqpddaNmb9MqdGp7xqa4WE"
              />
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <span className="text-primary font-label-sm uppercase mb-sm block tracking-widest">
              The Founders
            </span>
            <h2 className="font-headline-lg text-headline-lg mb-md">
              Passionate Travelers, Intentional Creators
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-md">
              Founded by Elena and Marcus, NOMAD began after a year-long journey across
              the Patagonian wilderness. They realized the market lacked vehicles that
              offered both the durability for off-road tracks and the aesthetic of a
              luxury loft.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant mb-lg">
              Every van in our fleet is a reflection of their personal travel standards:
              uncompromised quality, intuitive design, and a connection to the environment.
            </p>
            <div className="flex gap-md">
              <span
                className="material-symbols-outlined text-primary"
                data-weight="fill"
              >
                verified_user
              </span>
              <span
                className="material-symbols-outlined text-primary"
                data-weight="fill"
              >
                landscape
              </span>
              <span
                className="material-symbols-outlined text-primary"
                data-weight="fill"
              >
                camera_alt
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Fleet: Horizontal Card Slider/Showcase */}
      <section className="bg-surface-container-low py-xl">
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="flex justify-between items-end mb-lg">
            <div>
              <span className="text-primary font-label-sm uppercase mb-sm block tracking-widest">
                Our Fleet
              </span>
              <h2 className="font-headline-lg text-headline-lg">
                Meticulously Maintained Vessels
              </h2>
            </div>
            <Link
              href="/fleet"
              className="flex items-center gap-2 text-primary font-label-sm group"
            >
              VIEW FULL SPECS
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
                arrow_forward
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Van 1 */}
            <div className="glass-panel rounded-xl overflow-hidden hover:border-primary/50 transition-all group">
              <div className="h-64 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  alt="Interior of a luxury camper van featuring light wood paneling, minimalist furniture, and a large window looking out onto a pine forest"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuK8-iInwFB-hctw2h-s4w50ftNLFaFupZkMYVLY25-VDNRNO3tZxyYFphkPGm0OR2DPZZua54t-YRLRM_LxduM_BLCZoQdABVKaOEH0sMQyu7II4yIIJbznipPtbp_1fJbqnniJVsQynfuRrx4E1cePg0XLtR1yxiwa_PS-j7mQTdWwbxsl4zl9i2ggJbZS4E0rXMzlInPW_UVgYQOAHCRofZT8_2B86KyS0yeo0qL2wsoAyYK8pOKBXM_zwXf7seuHftIkP8bqU"
                />
              </div>
              <div className="p-md">
                <div className="flex justify-between items-start mb-sm">
                  <h3 className="font-headline-md text-headline-md">The Outpost</h3>
                  <span className="bg-primary/20 text-primary text-[10px] px-2 py-1 rounded uppercase font-bold">
                    Best Seller
                  </span>
                </div>
                <p className="font-body-md text-on-surface-variant mb-md">
                  Perfect for solo explorers or couples looking for a nimble off-grid
                  home.
                </p>
                <div className="flex flex-wrap gap-xs">
                  <span className="bg-white/5 border border-white/10 text-[12px] px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">bed</span> Sleeps 2
                  </span>
                  <span className="bg-white/5 border border-white/10 text-[12px] px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">solar_power</span>{" "}
                    Solar 400W
                  </span>
                  <span className="bg-white/5 border border-white/10 text-[12px] px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">wifi</span> Starlink
                  </span>
                </div>
              </div>
            </div>
            {/* Van 2 */}
            <div className="glass-panel rounded-xl overflow-hidden hover:border-primary/50 transition-all group">
              <div className="h-64 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  alt="Exterior profile shot of a sleek black converted Mercedes Sprinter van on a desert road under a vast starry sky"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZ5O0aHe2m7CdUFo3WIRyE9IT9frgIKXn0YPHZkErf9xOXReWcQFpROg8teSu0hqa8NYxfcLNMM1Xf9w6CzmTrDUsH0hRJYq_-fzZ609n3sUn93GWdkaXqS6iO9wh9_989HOt7k8_CYJ31mlAqtC-kS15ebrdpPT4GcKqBjW28ztbWchyUU8aZ7CyXi63OekTfF6ttp_2uMWioTRXIYdrDvWggO8_MHwpELHxapKfNTSmsfXbRlNMdDuW4kKztiDz35xEf-EiYH8g"
                />
              </div>
              <div className="p-md">
                <h3 className="font-headline-md text-headline-md mb-sm">The Horizon</h3>
                <p className="font-body-md text-on-surface-variant mb-md">
                  Extended wheelbase with a full wet bath and chef's kitchen.
                </p>
                <div className="flex flex-wrap gap-xs">
                  <span className="bg-white/5 border border-white/10 text-[12px] px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">groups</span>{" "}
                    Sleeps 4
                  </span>
                  <span className="bg-white/5 border border-white/10 text-[12px] px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">shower</span> Wet Bath
                  </span>
                  <span className="bg-white/5 border border-white/10 text-[12px] px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">ac_unit</span>{" "}
                    Winterized
                  </span>
                </div>
              </div>
            </div>
            {/* Van 3 */}
            <div className="glass-panel rounded-xl overflow-hidden hover:border-primary/50 transition-all group">
              <div className="h-64 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  alt="A heavy-duty 4x4 camper van with rugged tires and a roof rack carrying surfboards, parked on a beach at sunrise"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxc6Mugf7nzzEq1yH78aJLYK3LAm999vjDe5JcdPOVgcGsHfmoNQkcKnOZMTfXtrpa4iwyw4VMZfmVqzxmULGwF20RHy0Mc5XUtoFitP6RSap_lynhCpzXHk_zJ1lLkGmze0FnU3yAAzGepV2eZ424vv5hbyu-9WPTlDhar3BkGaIMReR3o1NJSnimhSziSRUfdl5c8zwPJOom7KkgxasB1guLVZxRXCdA_KvYG1vKi26z3OciGpGYVe-QgRIDVuBBtAmG5CXqbjk"
                />
              </div>
              <div className="p-md">
                <h3 className="font-headline-md text-headline-md mb-sm">The Summit</h3>
                <p className="font-body-md text-on-surface-variant mb-md">
                  Our heavy-duty 4x4 built for high-altitude peaks and rugged terrain.
                </p>
                <div className="flex flex-wrap gap-xs">
                  <span className="bg-white/5 border border-white/10 text-[12px] px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">terrain</span> 4x4
                    Drive
                  </span>
                  <span className="bg-white/5 border border-white/10 text-[12px] px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">
                      precision_manufacturing
                    </span>{" "}
                    Heavy Lift
                  </span>
                  <span className="bg-white/5 border border-white/10 text-[12px] px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">water_drop</span>{" "}
                    40 Gal Water
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-xl max-w-[1440px] mx-auto px-margin text-center">
        <div className="glass-panel p-xl rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-primary/5 to-transparent pointer-events-none"></div>
          <h2 className="font-headline-lg text-headline-lg mb-md relative z-10">
            Ready to start your journey?
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg max-w-xl mx-auto relative z-10">
            Our concierge team is standing by to help you choose the perfect vessel for
            your next adventure.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-md relative z-10">
            <Link
              href="/book-now"
              className="bg-primary text-on-primary px-xl py-md rounded-full font-label-sm active:scale-95 transition-all flex items-center justify-center"
            >
              Book Your Dates
            </Link>
            <Link
              href="/contact"
              className="bg-white/5 border border-white/10 text-white px-xl py-md rounded-full font-label-sm hover:bg-white/10 transition-all flex items-center justify-center"
            >
              Consult an Expert
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
