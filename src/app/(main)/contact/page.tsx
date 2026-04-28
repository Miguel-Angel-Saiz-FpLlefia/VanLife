export default function Contact() {
  return (
    <main className="relative min-h-screen pt-20">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Rugged mountain landscape at blue hour"
          className="w-full h-full object-cover opacity-40 grayscale-[0.3]"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUkaRU_efPlYm1GX9ixGmJhEctzvbNWEL9d8Xzq4ifcJrtDc2UYaEMKgECDmQ4mX_yVbB3L_T5--1SO_MFpi1btB8nIiYhWhfV3andzqgdFTAArljXuicBByNwt-vVKFd4CNnZCJAvdnrc9p-XGzSfVIQk5SgtT3TaN06ys_AzW53yaRTQ8get5ZeZwKiOOmUAuU9mxp0SXtEEXXJpcJxt_9eT9AxrzgqtIfqdWj63BMF_YjetmerOAnU-hiSAYyA1qsWrP7sZjTY"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface-dim/80 via-transparent to-surface-dim"></div>
      </div>
      <div className="relative z-10 max-w-[1440px] mx-auto px-margin py-xl min-h-[calc(100vh-80px)] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter w-full">
          {/* Content Sidebar */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-md">
            <span className="text-primary font-label-sm uppercase tracking-widest bg-primary/10 px-4 py-1.5 rounded-full w-fit">
              Get in touch
            </span>
            <h1 className="font-display-xl text-display-xl text-white">
              Your Next Adventure <span className="text-primary">Starts Here.</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
              Have questions about our fleet or planning your route? Our team of
              expedition specialists is ready to help you hit the road.
            </p>
            <div className="pt-8 space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 glass-panel rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">map</span>
                </div>
                <div>
                  <p className="font-label-sm text-zinc-500">HEADQUARTERS</p>
                  <p className="text-white">Whitefish, Montana</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 glass-panel rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">mail</span>
                </div>
                <div>
                  <p className="font-label-sm text-zinc-500">EMAIL US</p>
                  <p className="text-white">expeditions@nomad.camper</p>
                </div>
              </div>
            </div>
          </div>
          {/* Contact Form Card */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="glass-panel p-xl rounded-3xl shadow-2xl">
              <form className="space-y-md">
                {/* Name Field */}
                <div className="space-y-xs">
                  <label
                    className="font-label-sm text-on-surface-variant ml-1"
                    htmlFor="name"
                  >
                    Full Name
                  </label>
                  <input
                    className="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3.5 text-white placeholder:text-zinc-600 transition-all"
                    id="name"
                    placeholder="John Doe"
                    type="text"
                  />
                </div>
                {/* Email Field with Validation Error */}
                <div className="space-y-xs">
                  <label
                    className="font-label-sm text-error ml-1"
                    htmlFor="email"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      className="w-full bg-surface-container-low border-2 border-error focus:ring-1 focus:ring-error rounded-xl px-4 py-3.5 text-white placeholder:text-zinc-600 transition-all shadow-[0_0_15px_rgba(255,180,171,0.2)]"
                      id="email"
                      type="email"
                      defaultValue="john.doe@invalid"
                    />
                    <span className="material-symbols-outlined absolute right-4 top-3.5 text-error">
                      error
                    </span>
                  </div>
                  <p className="text-error text-sm font-medium mt-1 ml-1">
                    Please enter a valid email address
                  </p>
                </div>
                {/* Message Field */}
                <div className="space-y-xs">
                  <label
                    className="font-label-sm text-on-surface-variant ml-1"
                    htmlFor="message"
                  >
                    Your Message
                  </label>
                  <textarea
                    className="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3.5 text-white placeholder:text-zinc-600 transition-all resize-none"
                    id="message"
                    placeholder="Tell us about your trip plans..."
                    rows={5}
                  ></textarea>
                </div>
                <button
                  className="w-full bg-primary text-on-primary font-headline-md py-4 rounded-xl hover:bg-primary-container transition-all active:scale-[0.98] mt-4 flex items-center justify-center space-x-2"
                  type="submit"
                >
                  <span>Send Expedition Request</span>
                  <span className="material-symbols-outlined">send</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
