import Link from "next/link";

export default function Home() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[1024px] min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover"
            alt="luxury camper van parked on a cliff overlooking a misty mountain valley at dawn with cool blue tones and soft light"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtrpwtGB_DdEf4ed-irU9QshYYRIHex1aXaBIMMvEhzH8qq9pcZIjLjEdtWcTBj3g6xkknasup610r3vR4sMpQJLTDv4J85HDPQjgbkqVu1ErA7KwpyeYgCJF1AFSXIGbnl1Z00hZu6lB_2_GWtELmH8HWAJTYwyLFieeOroJCkLaG0mA3lvo1qQS465MbsAcm84v82Xh_ACho_pkCgieEmGXo6Mn-7-18E22X7K5oLGKuKk-PwJ-WPxhI6fDec2RX0mo7j3qfeTI"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-surface-dim/40 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 text-center">
          <div className="inline-flex items-center gap-xs bg-white/5 backdrop-blur-md border border-white/10 px-md py-xs rounded-full mb-md">
            <span
              className="material-symbols-outlined text-[#139A9A] text-sm"
              data-icon="explore"
            >
              explore
            </span>
            <span className="text-label-sm uppercase tracking-widest text-zinc-300">
              Uncharted Paths Await
            </span>
          </div>
          <h1 className="font-display-xl text-display-xl text-white mb-md max-w-4xl mx-auto">
            Your Adventure Starts Here
          </h1>
          <p className="font-body-lg text-body-lg text-secondary-fixed-dim max-w-2xl mx-auto mb-xl">
            Experience ultimate freedom with our fully equipped camper vans. Designed
            for those who seek the wild without compromising on comfort.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-md">
            <Link
              href="/fleet"
              className="bg-primary text-on-primary-container px-xl py-md rounded-lg font-headline-md text-headline-md active:scale-95 transition-transform shadow-xl shadow-primary/20"
            >
              Explore Our Fleet
            </Link>
            <button className="bg-white/5 backdrop-blur-xl border border-white/20 text-white px-xl py-md rounded-lg font-headline-md text-headline-md hover:bg-white/10 active:scale-95 transition-transform">
              Watch Film
            </button>
          </div>
        </div>
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-xs">
          <span className="text-label-sm text-zinc-500 uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#139A9A] to-transparent"></div>
        </div>
      </section>

      {/* Bento Grid Fleet Features */}
      <section className="bg-surface py-xl px-8 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Main Feature Card */}
          <div className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-high border border-white/5 min-h-[400px]">
            <img
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              alt="interior of a luxury camper van"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzIOWEAEKiSzf-p_l8RvkbjJUp09wlRDu3XTytEqtESTNKYc7So3DS_UYOqi25GBLBNitdtRbqvWKlMT1mgSSvvvUQA7wk7l2U6Iwgkn0JWYZHejgjKTm0gYY0SuFk7qO2weiQSD1m6RQX3G4Kj_E6ccDjevyZ9IlIdI-rkPF68qkCbAhD_HWDAF8-9tRAaEwFMsoS8BJg380oBJePSVTSbhEoRlT3CGaJn_VGwD8pKFiAPKW7M6QldddCU88oZMisS0wuJl7BRxE"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-surface-dim to-transparent"></div>
            <div className="relative h-full flex flex-col justify-end p-xl">
              <span className="text-[#139A9A] font-bold text-label-sm mb-base uppercase tracking-tighter">
                Premium Comfort
              </span>
              <h3 className="text-headline-lg font-headline-lg text-white mb-sm">
                Off-Grid Excellence
              </h3>
              <p className="text-on-surface-variant max-w-md">
                Our fleet features lithium power systems and solar arrays to keep you
                connected in the middle of nowhere.
              </p>
            </div>
          </div>
          {/* Secondary Feature Card */}
          <div className="md:col-span-4 bg-surface-container-highest border border-white/10 rounded-xl p-xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-[#139A9A]/20 rounded-lg flex items-center justify-center mb-md">
                <span className="material-symbols-outlined text-[#139A9A]" data-icon="wifi">
                  wifi
                </span>
              </div>
              <h3 className="text-headline-md font-headline-md text-white mb-sm">
                Stay Connected
              </h3>
              <p className="text-on-surface-variant">
                Satellite internet capabilities included in all luxury models for digital
                nomads.
              </p>
            </div>
            <div className="pt-md mt-md border-t border-white/5 flex items-center gap-base">
              <span className="text-display-xl font-display-xl text-primary/40">01</span>
              <span className="text-label-sm text-zinc-500 uppercase">
                Seamless connectivity
              </span>
            </div>
          </div>
          {/* Bento Bottom Row */}
          <div className="md:col-span-4 bg-[#139A9A] rounded-xl p-xl group">
            <div className="flex flex-col h-full justify-between">
              <span
                className="material-symbols-outlined text-on-primary-container text-4xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                pets
              </span>
              <div>
                <h3 className="text-headline-md font-headline-md text-on-primary-container mb-sm">
                  Pet Friendly
                </h3>
                <p className="text-on-primary-container/80">
                  Adventure is better with your best friend. All our vans are pet-ready.
                </p>
              </div>
            </div>
          </div>
          <div className="md:col-span-4 relative overflow-hidden rounded-xl border border-white/5">
            <img
              className="w-full h-full object-cover opacity-50"
              alt="close up of a camper van kitchen"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0Kh3c8r54-3BkpPdJCNqBdVw0PBv_Rw2AKUps7mePJAZa1EpbWDxaGOeW_dCABYeHWxcwWI4ckFspOjOtCCXsP4FKrArxGTJnBFKcfP2HTf0QnDmrVHIEtPQrNN09k6jWqvWvioNlw6xzuiU9wgANqsDgk3lstQuELvE20fe0jPvmAcqeTCJhorg6btfObODdkcIFNRsi_CHYJ20UsqLTQ1YPRV7mmwmaujqWRxvjBTn-2XVxLwUNoy_6zKMUiV95LnP3ry2I57I"
            />
            <div className="absolute inset-0 flex items-center justify-center p-md bg-surface-container/60 backdrop-blur-sm">
              <div className="text-center">
                <h3 className="text-headline-md font-headline-md text-white">
                  Full Kitchen
                </h3>
                <p className="text-on-surface-variant text-sm mt-xs">
                  Gourmet meals, anywhere.
                </p>
              </div>
            </div>
          </div>
          <div className="md:col-span-4 bg-surface-container-low border border-white/5 rounded-xl p-xl">
            <div className="flex items-center justify-between mb-xl">
              <div className="flex -space-x-4">
                <div className="w-12 h-12 rounded-full border-2 border-surface bg-zinc-800 flex items-center justify-center overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    alt="profile portrait"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVmqWESqAUXdGIgAdxXU7leulNNnPclT66Y0g7mHZxD5er9nFnLazgu74G-6z5MD-V8bY0NyNAfipUfYsei_rBSmOCVl2lsGUGBc84Pry2i8RfcHvVubRIU2JPCVkW4ARCQ4orCm168_lMANWnk_VDy2hY6t7K3f7q63LqHR0nSA191YEkyva6Rw92POBnkCKz4-PMKp_rBM0t0r4Y2-3WNFYNmocR-U0d1EljCwtsdPs7ZSA_YIh1OUgxF0aqbUJEtHsTL2-kiPk"
                  />
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-surface bg-zinc-800 flex items-center justify-center overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    alt="profile portrait"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAikMJ_tolDOZr0FRUj2VaDNvf4f7kat46Ib8y-rOjj6HosiyNSlSeFXn1cl5B8wXiDQSIuv-tGbem_Ks-RlJ-J0yGQDSbWYzaeyTYm3bAkeZZbKNcKbgVSFVhKWfB6icVNNlhxOj2IW4F6eiaHioQS31pG8EfHRyn0frQw2oqNj8Q6i-dedhCC12REROBYP4btn7qS77iZUgvPVV_z3iduyq3EsptorjYY7uMlHslThRouM8QoJSWRaGUAGB-853E4KAXgFW5i2uw"
                  />
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-surface bg-zinc-700 flex items-center justify-center text-label-sm text-white">
                  +2k
                </div>
              </div>
              <span className="text-primary font-bold">4.9/5</span>
            </div>
            <h3 className="text-headline-md font-headline-md text-white mb-sm">
              Loved by Explorers
            </h3>
            <p className="text-on-surface-variant italic">
              "The most seamless rental experience I've ever had. Truly felt like home
              on wheels."
            </p>
          </div>
        </div>
      </section>

      {/* CTA Canvas Section */}
      <section className="py-xl relative">
        <div className="max-w-7xl mx-auto px-8">
          <div className="bg-surface-container-high rounded-2xl overflow-hidden relative border border-white/10 flex flex-col md:flex-row">
            <div className="flex-1 p-xl flex flex-col justify-center">
              <h2 className="font-headline-lg text-headline-lg text-white mb-md">
                Ready to hit the road?
              </h2>
              <p className="text-on-surface-variant mb-xl max-w-md">
                Our booking process is as smooth as our drives. Choose your dates and
                start your journey today.
              </p>
              <div className="flex gap-md">
                <Link
                  href="/book-now"
                  className="bg-[#139A9A] text-on-primary-container px-lg py-sm rounded-lg font-bold flex items-center justify-center"
                >
                  Start Booking
                </Link>
                <Link
                  href="/book-now"
                  className="text-white flex items-center gap-xs font-bold hover:gap-md transition-all"
                >
                  View Pricing{" "}
                  <span className="material-symbols-outlined" data-icon="arrow_forward">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
            <div className="flex-1 min-h-[300px]">
              <img
                className="w-full h-full object-cover"
                alt="a scenic road winding through snow capped mountains at twilight with cinematic lighting"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGRtFT4q_QmUjSrjnbmSiR3lSta3vVGZHFW7hj2ugUG7YKDvFexKOfRKHz-xmnjYasujJ-yiIPmYPYyEbd1fRkpkbYerIL5GjUIMn7MXIokfnvlhIOK4_6u9o0bylcG9hhbG3qm7JZOmHue8vsUWXylPGSAGB41yZjUoLhQk5twhpT1e5Q8nzKMox6KRbvudJCKE_7cyCKn8ZWq7peV9o3yFMkkk0z_Q7LTb4nd8ab2Cv6WJNUV50v7fqNbRgDxId8vVbxgX3cbhA"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
