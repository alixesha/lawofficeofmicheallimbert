import { CheckCircle } from 'lucide-react';

const pillars = [
  'Uncompromising integrity in every case',
  'Personalized strategy for each client',
  'Transparent communication always',
  'Aggressive advocacy in the courtroom',
  'Decades of proven legal expertise',
  'Results-driven representation',
];

export default function About() {
  return (
    <section id="about" className="py-28 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1575517111839-3a3843ee7f5d?auto=format&fit=crop&w=800&q=80"
                alt="Lambert Law attorneys"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div className="absolute -bottom-6 -right-6 bg-amber-400 rounded-2xl p-6 shadow-2xl">
              <div className="text-black text-4xl font-extrabold">20+</div>
              <div className="text-black/80 text-sm font-semibold mt-1">Years of Excellence</div>
            </div>

            <div className="absolute top-6 -left-6 bg-[#111] border border-white/10 rounded-2xl px-5 py-4 shadow-xl">
              <div className="text-amber-400 text-2xl font-extrabold">3,500+</div>
              <div className="text-gray-400 text-xs mt-1">Cases Won</div>
            </div>
          </div>

          <div>
            <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">Our Story</span>
            <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              Justice-Driven.
              <br />
              <span className="text-amber-400">Results-Proven.</span>
            </h2>

            <p className="mt-6 text-gray-400 leading-relaxed">
              Founded in 2004, Lambert Law Firm has built a reputation as one of the most trusted
              legal practices in the region. Our team of seasoned attorneys brings a depth of
              experience across a wide spectrum of legal disciplines, ensuring that every client
              receives expert representation tailored to their unique circumstances.
            </p>
            <p className="mt-4 text-gray-400 leading-relaxed">
              We believe that access to powerful legal representation is a fundamental right. That
              is why we work tirelessly to deliver not just legal services, but real justice — with
              honesty, compassion, and relentless dedication to your cause.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pillars.map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300 text-sm">{p}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-10 px-7 py-3.5 bg-amber-400 text-black font-bold rounded-full hover:bg-amber-300 transition-colors text-sm tracking-wide"
            >
              Meet Our Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
