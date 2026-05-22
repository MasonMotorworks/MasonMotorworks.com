export default function MasonMotorworks() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans animate-[pageReveal_1s_ease-out] origin-center">
      <style>{`
        @keyframes pageReveal {
          0% {
            opacity: 0;
            transform: scale(0.85);
            filter: blur(12px);
          }

          60% {
            opacity: 1;
            transform: scale(1.02);
            filter: blur(0px);
          }

          100% {
            opacity: 1;
            transform: scale(1);
            filter: blur(0px);
          }
        }
      `}</style>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-red-700/20 via-transparent to-blue-700/10" />

        <div className="relative max-w-7xl mx-auto px-6 py-8 lg:py-14">
          {/* Top Nav */}
          <nav className="flex items-center justify-between mb-12 sticky top-0 z-50 bg-neutral-950/70 backdrop-blur border-b border-white/10 py-4 px-2 rounded-b-2xl">
            <div>
              <div className="flex items-center gap-4">
              <img
                src="/logo.png"
                alt="Mason Motorworks Logo"
                className="w-14 h-14 object-contain"
              />

              <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                  Mason Motorworks
                </h1>
              </div>
            </div>
              <p className="text-sm text-neutral-400 tracking-wide">
                Repair • Diagnostics • Modification • Fabrication
              </p>
            </div>

            <div className="hidden md:flex gap-6 text-sm text-neutral-300">
              <a href="#about" className="hover:text-white transition">About</a>
              <a href="#pricing" className="hover:text-white transition">Pricing</a>
              <a href="#intake" className="hover:text-white transition">Intake</a>
              <a href="#contact" className="hover:text-white transition">Contact</a>
            </div>
          </nav>

          {/* First Scroll Hook */}
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/30 bg-red-500/10 text-red-300 text-sm mb-6">
                Built on Experience, Not Gimmicks
              </div>

              <h2 className="text-5xl md:text-6xl font-black leading-tight tracking-tight mb-6">
                Honest Repair.
                <br />
                Clean Work.
                <br />
                Performance Mindset.
              </h2>

              <p className="text-lg text-neutral-300 max-w-xl mb-8 leading-relaxed">
                Mason Motorworks delivers reliable automotive repair,
                diagnostics, maintenance, and modification work with a
                detail-oriented approach focused on quality, communication,
                and long-term trust.
              </p>

              <div className="flex flex-wrap gap-3 mb-8 text-sm text-neutral-300">
                <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10">
                  LLC Registered
                </div>

                <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10">
                  Performance Friendly
                </div>

                <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10">
                  Transparent Communication
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-10">
                <a
                  href="#intake"
                  className="px-6 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
                >
                  Start Intake Form
                </a>

                <a
                  href="#contact"
                  className="px-6 py-4 rounded-2xl border border-white/20 hover:bg-white/10 transition"
                >
                  Contact
                </a>
              </div>

              {/* Trust Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  Transparent Pricing
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  Diagnostics First
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  OEM + Performance
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  Customer-Focused
                </div>
              </div>
            </div>

            {/* Right Side Card */}
            <div className="relative">
              <div className="absolute inset-0 blur-3xl opacity-20 bg-red-600 rounded-full" />

              <div className="relative bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <p className="text-neutral-400 text-sm">Current Focus</p>
                    <h3 className="text-2xl font-bold">Repair + Modification</h3>
                  </div>

                  <div className="w-4 h-4 rounded-full bg-green-400 animate-pulse" />
                </div>

                <div className="space-y-5 text-neutral-300">
                  <div className="flex justify-between border-b border-white/10 pb-4">
                    <span>Diagnostics</span>
                    <span>Electrical</span>
                  </div>

                  <div className="flex justify-between border-b border-white/10 pb-4">
                    <span>Suspension</span>
                    <span>Brake Service</span>
                  </div>

                  <div className="flex justify-between border-b border-white/10 pb-4">
                    <span>Performance Parts</span>
                    <span>Bolt-On Mods</span>
                  </div>

                  <div className="flex justify-between border-b border-white/10 pb-4">
                    <span>Maintenance</span>
                    <span>Custom Solutions</span>
                  </div>
                </div>

                <div className="mt-8 p-5 rounded-2xl bg-black/40 border border-white/10">
                  <p className="text-sm text-neutral-400 mb-2">Why customers stay</p>
                  <p className="text-lg leading-relaxed text-neutral-200">
                    Clear communication, realistic expectations, and work done
                    with pride instead of rushed flat-rate shortcuts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-red-400 uppercase tracking-[0.2em] text-sm mb-4">
              About
            </p>

            <h3 className="text-4xl font-bold mb-6">
              Built to earn trust before earning repeat business.
            </h3>
          </div>

          <div className="space-y-6 text-neutral-300 leading-relaxed text-lg">
            <p>
              Mason Motorworks was built around the idea that customers deserve
              honest communication, quality work, and realistic solutions — not
              upsells or pressure.
            </p>

            <p>
              The goal is simple: deliver dependable repair work while helping
              customers build, maintain, and improve vehicles they actually
              enjoy driving.
            </p>

            <p>
              From diagnostics and maintenance to modifications and performance
              upgrades, every job is approached with attention to detail and a
              long-term mindset.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="border-y border-white/10 bg-white/[0.03]"
      >
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="mb-12">
            <p className="text-red-400 uppercase tracking-[0.2em] text-sm mb-4">
              General Pricing
            </p>

            <h3 className="text-4xl font-bold mb-4">
              Straightforward pricing structure.
            </h3>

            <p className="text-neutral-400 max-w-2xl text-lg">
              Pricing depends on vehicle complexity, parts availability, and
              modification level. Estimates are discussed before work begins.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl border border-white/10 bg-black/30">
              <p className="text-neutral-400 mb-2">Diagnostics</p>
              <h4 className="text-4xl font-black mb-4">$—</h4>
              <p className="text-neutral-300 leading-relaxed">
                Electrical diagnostics, drivability concerns, inspections, and
                troubleshooting.
              </p>
            </div>

            <div className="p-8 rounded-3xl border border-red-500/30 bg-red-500/10 scale-105 shadow-2xl">
              <p className="text-red-300 mb-2">Most Requested</p>
              <h4 className="text-4xl font-black mb-4">Repair</h4>
              <p className="text-neutral-200 leading-relaxed">
                Brake service, suspension work, maintenance, cooling systems,
                and general repair.
              </p>
            </div>

            <div className="p-8 rounded-3xl border border-white/10 bg-black/30">
              <p className="text-neutral-400 mb-2">Modification Work</p>
              <h4 className="text-4xl font-black mb-4">Custom</h4>
              <p className="text-neutral-300 leading-relaxed">
                Bolt-on performance parts, exhaust work, suspension upgrades,
                aesthetic installs, and custom projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Intake Form */}
      <section id="intake" className="max-w-5xl mx-auto px-6 py-20">
        <div className="mb-10 text-center">
          <p className="text-red-400 uppercase tracking-[0.2em] text-sm mb-4">
            Intake Form
          </p>

          <h3 className="text-4xl font-bold mb-4">
            Start your repair or build request.
          </h3>

          <p className="text-neutral-400 text-lg">
            Fill out the form below and Mason Motorworks will reach out with
            next steps.
          </p>
        </div>

        <div className="grid gap-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              placeholder="Full Name"
              className="bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-red-400"
            />

            <input
              placeholder="Phone / Email"
              className="bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-red-400"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <input
              placeholder="Year"
              className="bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-red-400"
            />

            <input
              placeholder="Make"
              className="bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-red-400"
            />

            <input
              placeholder="Model"
              className="bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-red-400"
            />
          </div>

          <textarea
            rows="6"
            placeholder="Describe the issue, repair needed, or modification goals..."
            className="bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-red-400"
          />

          <button className="w-full md:w-fit px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition">
            Submit Request
          </button>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="border-t border-white/10 bg-black/40"
      >
        <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-10">
          <div>
            <h3 className="text-4xl font-bold mb-6">
              Ready to get started?
            </h3>

            <p className="text-neutral-300 text-lg leading-relaxed max-w-xl">
              Whether it’s maintenance, diagnostics, or performance work,
              Mason Motorworks is focused on building long-term customer trust
              through consistency and quality.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl border border-white/10 bg-white/5">
              <p className="text-neutral-400 mb-2">Phone</p>
              <p className="text-xl font-semibold">4022130962</p>
            </div>

            <div className="p-6 rounded-3xl border border-white/10 bg-white/5">
              <p className="text-neutral-400 mb-2">Email</p>
              <p className="text-xl font-semibold break-all">
                masonmotorworks237@gmail.com
              </p>
            </div>

            <div className="p-6 rounded-3xl border border-white/10 bg-white/5 sm:col-span-2">
              <p className="text-neutral-400 mb-2">Socials</p>
              <div className="flex gap-4 text-lg">
                <a href="#" className="hover:text-red-400 transition">
                  Instagram
                </a>
                <a href="https://www.facebook.com/profile.php?id=61589946585700" target="_blank" className="hover:text-red-400 transition">
                  Facebook
                </a>
                <a href="#" className="hover:text-red-400 transition">
                  TikTok
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
