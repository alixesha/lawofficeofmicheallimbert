import { ArrowRight, ShieldCheck, Award, Users } from 'lucide-react';

const stats = [
  { icon: ShieldCheck, value: '98%', label: 'Win Rate' },
  { icon: Award, value: '20+', label: 'Years Experience' },
  { icon: Users, value: '3,500+', label: 'Cases Won' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/40 bg-amber-400/10 text-amber-400 text-xs font-semibold tracking-widest uppercase mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          Trusted Legal Representation Since 2004
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight">
          We Fight For
          <br />
          <span className="text-amber-400">Your Justice</span>
        </h1>

        <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
          An elite legal team committed to protecting your rights with unmatched expertise,
          integrity, and results that speak for themselves.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="group flex items-center gap-2 px-8 py-4 bg-amber-400 text-black font-bold rounded-full hover:bg-amber-300 transition-all duration-300 hover:shadow-xl hover:shadow-amber-400/30 text-sm tracking-wide"
          >
            Get Free Consultation
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#services"
            className="px-8 py-4 border border-white/30 text-white font-semibold rounded-full hover:border-amber-400 hover:text-amber-400 transition-all duration-300 text-sm tracking-wide"
          >
            Our Practice Areas
          </a>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center mb-1">
                <Icon className="w-5 h-5 text-amber-400" />
              </div>
              <span className="text-3xl font-extrabold text-white">{value}</span>
              <span className="text-xs text-gray-400 uppercase tracking-widest">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gray-500 to-transparent" />
      </div>
    </section>
  );
}
