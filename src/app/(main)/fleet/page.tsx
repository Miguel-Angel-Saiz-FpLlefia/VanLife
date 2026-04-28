import Link from "next/link";

export default function Fleet() {
  return (
    <main className="pt-32 pb-xl px-margin max-w-[1440px] mx-auto">
      {/* Hero Section Header */}
      <div className="mb-xl">
        <h1 className="font-display-xl text-display-xl text-white mb-md">Our Fleet</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Select your vessel for the unknown. Each NOMAD campervan is engineered for
          comfort and autonomy in the wildest environments.
        </p>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-sm mb-lg">
        <button className="px-md py-xs bg-primary text-on-primary-container rounded-full font-label-sm text-label-sm">
          ALL MODELS
        </button>
        <button className="px-md py-xs glass-card text-on-surface-variant rounded-full font-label-sm text-label-sm hover:border-primary/50 transition-colors">
          COMPACT
        </button>
        <button className="px-md py-xs glass-card text-on-surface-variant rounded-full font-label-sm text-label-sm hover:border-primary/50 transition-colors">
          ADVENTURE 4X4
        </button>
        <button className="px-md py-xs glass-card text-on-surface-variant rounded-full font-label-sm text-label-sm hover:border-primary/50 transition-colors">
          FAMILY LUXURY
        </button>
        <button className="px-md py-xs glass-card text-on-surface-variant rounded-full font-label-sm text-label-sm hover:border-primary/50 transition-colors">
          OFF-GRID PRO
        </button>
      </div>

      {/* Fleet Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {/* Card 1 */}
        <div className="glass-panel rounded-xl overflow-hidden group">
          <div className="relative h-64 overflow-hidden">
            <img
              alt="Volkswagen California"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBBZArGRG3d83ffUXUA4o_oRpGN-QheAOX-pPhKD1OrGGfEIWSW9jR0A1NiBRKlOyJEP-iM9vm6jyUTBecHnSXnr3O9bhVy3D7kTD_RPHBCsu0x0v9K7m-sPypmAvrxpnX62vZlLqbFsM914Hghb4ic_dHZ1_O5pAu0gheflNExHCB4RgQ-4gx_cYwJaRRzSBOfkrzNI2pC01preQLIXrN_XM3j4dN8aGuDQqc4WEjdT2TgSGvVKddE4kxs9OkPnY67CI40DrGCyo"
            />
            <div className="absolute top-4 left-4 bg-[#139A9A] text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">
              Available
            </div>
          </div>
          <div className="p-md">
            <div className="flex justify-between items-start mb-sm">
              <h3 className="font-headline-md text-headline-md text-white">
                Volkswagen California
              </h3>
              <div className="text-right">
                <span className="text-primary font-bold text-xl">120€</span>
                <span className="text-on-surface-variant text-sm">/day</span>
              </div>
            </div>
            <div className="flex gap-md mb-md border-y border-white/5 py-md">
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="group">
                  group
                </span>
                <span className="text-sm">Sleeps 4</span>
              </div>
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="kitchen">
                  kitchen
                </span>
                <span className="text-sm">Full Kitchen</span>
              </div>
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="shower">
                  shower
                </span>
                <span className="text-sm">Bathroom</span>
              </div>
            </div>
            <Link
              href="/vehicle/volkswagen-california"
              className="w-full py-sm rounded-lg border border-primary/30 text-primary font-bold hover:bg-primary hover:text-on-primary-container transition-all flex justify-center"
            >
              View Details
            </Link>
          </div>
        </div>

        {/* Card 2 */}
        <div className="glass-panel rounded-xl overflow-hidden group">
          <div className="relative h-64 overflow-hidden">
            <img
              alt="Mercedes Marco Polo"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJh0fR3Kf61-DEF1XchyoOmT_JHEdps53i-yfwLGg10TNiNBj1qew3fwWrhfAFvK_gAP2M3193Ijgwy9_G_60_CbRKrZKVAwbW24Hc74yl8PXvkcNDMwgEeskLfXBTMCkFWgKJdtoysi8L8cILUj6-H7_ru88yPAw-iWgp6nLUs4kAcQBMfGRwnHY3abO9pB6TRLrg94OhzGFMoEiYStxYEV4syK3P8fOOG0c_jw5jnyk68sm0lKO50i1IrtecPYuwIqAigcu56_g"
            />
            <div className="absolute top-4 left-4 bg-secondary text-on-secondary px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">
              Premium
            </div>
          </div>
          <div className="p-md">
            <div className="flex justify-between items-start mb-sm">
              <h3 className="font-headline-md text-headline-md text-white">
                Mercedes Marco Polo
              </h3>
              <div className="text-right">
                <span className="text-primary font-bold text-xl">145€</span>
                <span className="text-on-surface-variant text-sm">/day</span>
              </div>
            </div>
            <div className="flex gap-md mb-md border-y border-white/5 py-md">
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="group">
                  group
                </span>
                <span className="text-sm">Sleeps 4</span>
              </div>
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="wifi">
                  wifi
                </span>
                <span className="text-sm">Starlink</span>
              </div>
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="ac_unit">
                  ac_unit
                </span>
                <span className="text-sm">Climate Control</span>
              </div>
            </div>
            <Link
              href="/vehicle/mercedes-marco-polo"
              className="w-full py-sm rounded-lg border border-primary/30 text-primary font-bold hover:bg-primary hover:text-on-primary-container transition-all flex justify-center"
            >
              View Details
            </Link>
          </div>
        </div>

        {/* Card 3 */}
        <div className="glass-panel rounded-xl overflow-hidden group">
          <div className="relative h-64 overflow-hidden">
            <img
              alt="Ford Transit Trail"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8s70d3w_cx2C2OhI61rFpfHEO26KtbNESIwQL2mZS4dOvsdb08j3QYSc3cwKw5-WVTr9JlJRZIh0Nn4BJCHmbZPPS8aadmgLDhg4cZwi7Mm7B0lTJHrjnUQnWOkCCHgBdUxL2uw1nZLk_-tGhtDvQWsBbLYnJ_ZD-zdVFBFwV-bb1L5FQUwMObHwMAXyCrdjAZ90zk0h0cFjusanRCBn0KUSyQJVkX0S7QO6LRkwjIiLGLuwLOAdgqnMgAMda9wAFZBv9ul20CGE"
            />
          </div>
          <div className="p-md">
            <div className="flex justify-between items-start mb-sm">
              <h3 className="font-headline-md text-headline-md text-white">
                Ford Transit Trail
              </h3>
              <div className="text-right">
                <span className="text-primary font-bold text-xl">110€</span>
                <span className="text-on-surface-variant text-sm">/day</span>
              </div>
            </div>
            <div className="flex gap-md mb-md border-y border-white/5 py-md">
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="group">
                  group
                </span>
                <span className="text-sm">Sleeps 2</span>
              </div>
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="terrain">
                  terrain
                </span>
                <span className="text-sm">AWD</span>
              </div>
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="solar_power">
                  solar_power
                </span>
                <span className="text-sm">Solar Kit</span>
              </div>
            </div>
            <Link
              href="/vehicle/ford-transit-trail"
              className="w-full py-sm rounded-lg border border-primary/30 text-primary font-bold hover:bg-primary hover:text-on-primary-container transition-all flex justify-center"
            >
              View Details
            </Link>
          </div>
        </div>

        {/* Card 4 */}
        <div className="glass-panel rounded-xl overflow-hidden group">
          <div className="relative h-64 overflow-hidden">
            <img
              alt="Hymer Grand Canyon"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAECUtQB8tnUMez7bf-cbJ03QCRqH7ijcUAnEDN4CF-irZFH1oMzXtHLlGb4Vz6hj48ra5cp9XkMrBdI9xePKqnSewvNkUyFL2Rjgtj3goSoY2pilWsv5nJSYFI-oereCSvLjKM5HqLqBPWBUsd7moznpXCP5harMe_GD3PtGUqb43WkDhF8LG9mgzrM4W9QEXFknr3osZ1s5v6214HR99D6-VZH59ahGsO_IWwsdaXFkfW0skskCm4GzFvjrd11TXcDmyyR9eybOk"
            />
            <div className="absolute top-4 left-4 bg-error-container text-on-error-container px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">
              Few Left
            </div>
          </div>
          <div className="p-md">
            <div className="flex justify-between items-start mb-sm">
              <h3 className="font-headline-md text-headline-md text-white">
                Hymer Grand Canyon
              </h3>
              <div className="text-right">
                <span className="text-primary font-bold text-xl">180€</span>
                <span className="text-on-surface-variant text-sm">/day</span>
              </div>
            </div>
            <div className="flex gap-md mb-md border-y border-white/5 py-md">
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="group">
                  group
                </span>
                <span className="text-sm">Sleeps 5</span>
              </div>
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="bathtub">
                  bathtub
                </span>
                <span className="text-sm">Hot Shower</span>
              </div>
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="oven_gen">
                  oven_gen
                </span>
                <span className="text-sm">Full Oven</span>
              </div>
            </div>
            <Link
              href="/vehicle/hymer-grand-canyon"
              className="w-full py-sm rounded-lg border border-primary/30 text-primary font-bold hover:bg-primary hover:text-on-primary-container transition-all flex justify-center"
            >
              View Details
            </Link>
          </div>
        </div>

        {/* Card 5 */}
        <div className="glass-panel rounded-xl overflow-hidden group">
          <div className="relative h-64 overflow-hidden">
            <img
              alt="Nomad Custom Sprinter"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1T9uPur4_VM8IyFsOwuoAjjEi8msUMbX3-8PXbFAMLnGzxu6q1fJHS4vDjnskvKIrJ4WiZ6KQksoUouMyluZB1TrCAODMq1DHEjCCk8sGbVebmwghmGUM5KPzK21vRvJs8UYx4nIUCdl4DgXFF6bp-D9S_CQOGkLk8hJoTm37SPYHt6p-xbGHWCmlxNkTml8xTxx8KCFsEPKvjYh4eWy8FrJwAzAkGP8Jm09VgHrRM9IykEP3lrwIX-qtkNmZNpiZe4trDY2JIwE"
            />
          </div>
          <div className="p-md">
            <div className="flex justify-between items-start mb-sm">
              <h3 className="font-headline-md text-headline-md text-white">
                Nomad Sprinter Pro
              </h3>
              <div className="text-right">
                <span className="text-primary font-bold text-xl">160€</span>
                <span className="text-on-surface-variant text-sm">/day</span>
              </div>
            </div>
            <div className="flex gap-md mb-md border-y border-white/5 py-md">
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="group">
                  group
                </span>
                <span className="text-sm">Sleeps 2</span>
              </div>
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="work">
                  work
                </span>
                <span className="text-sm">Office Space</span>
              </div>
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="bolt">
                  bolt
                </span>
                <span className="text-sm">Li-Ion Power</span>
              </div>
            </div>
            <Link
              href="/vehicle/nomad-sprinter-pro"
              className="w-full py-sm rounded-lg border border-primary/30 text-primary font-bold hover:bg-primary hover:text-on-primary-container transition-all flex justify-center"
            >
              View Details
            </Link>
          </div>
        </div>

        {/* Card 6 */}
        <div className="glass-panel rounded-xl overflow-hidden group">
          <div className="relative h-64 overflow-hidden">
            <img
              alt="VW ID Buzz"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCksUW7IM-ZV9Eaw-EyvEbw2_De1hNFwcDvq0pOcaeBSclFVOdVioueuRQtZMrueWP1vnd2osnFlUVl1SWLRWti_QCwyOJ_Y_wJJx02qX7m-xAXGWwom7gnYthavDKAPF1cGmwGJQK81TcwzG6UQimzXmqJEF6qpNFKuUD3_IKquEw8bLs1kGLokGbZdGWOJOznnjmjBotcj8KMLXGou_xIWHrbBGToSAVUyTvjYX84dINstkpGbue5k5P1DXFhpjp1hHvtMW8-6Fk"
            />
            <div className="absolute top-4 left-4 bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">
              Electric
            </div>
          </div>
          <div className="p-md">
            <div className="flex justify-between items-start mb-sm">
              <h3 className="font-headline-md text-headline-md text-white">
                Volkswagen ID. Buzz
              </h3>
              <div className="text-right">
                <span className="text-primary font-bold text-xl">135€</span>
                <span className="text-on-surface-variant text-sm">/day</span>
              </div>
            </div>
            <div className="flex gap-md mb-md border-y border-white/5 py-md">
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="group">
                  group
                </span>
                <span className="text-sm">Sleeps 3</span>
              </div>
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="ev_station">
                  ev_station
                </span>
                <span className="text-sm">400km Range</span>
              </div>
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-primary" data-icon="eco">
                  eco
                </span>
                <span className="text-sm">Sustainable</span>
              </div>
            </div>
            <Link
              href="/vehicle/volkswagen-id-buzz"
              className="w-full py-sm rounded-lg border border-primary/30 text-primary font-bold hover:bg-primary hover:text-on-primary-container transition-all flex justify-center"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>

      {/* Pagination / Load More */}
      <div className="mt-xl flex justify-center">
        <button className="flex items-center justify-center gap-sm glass-card px-xl py-md rounded-lg text-white font-bold hover:bg-white/5 transition-all">
          <span>View All Fleet</span>
          <span className="material-symbols-outlined" data-icon="arrow_forward">
            arrow_forward
          </span>
        </button>
      </div>
    </main>
  );
}
