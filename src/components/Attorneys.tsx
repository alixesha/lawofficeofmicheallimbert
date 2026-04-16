import { Linkedin, Mail } from 'lucide-react';

const attorneys = [
  {
    name: 'James Lambert',
    role: 'Founding Partner & Criminal Defense',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    bar: 'Bar No. 042891',
  },
  {
    name: 'Diana Reyes',
    role: 'Senior Partner & Family Law',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    bar: 'Bar No. 071234',
  },
  {
    name: 'Marcus Chen',
    role: 'Partner & Business Law',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bar: 'Bar No. 098345',
  },
];

export default function Attorneys() {
  return (
    <section id="attorneys" className="py-28 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">Our Team</span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-white">Meet the Attorneys</h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Seasoned legal professionals with the expertise and dedication to fight for your best outcome.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {attorneys.map(({ name, role, image, bar }) => (
            <div
              key={name}
              className="group relative bg-[#111] border border-white/5 rounded-2xl overflow-hidden hover:border-amber-400/30 transition-all duration-500"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={image}
                  alt={name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-amber-400 text-xs font-semibold tracking-widest mb-1">{bar}</p>
                <h3 className="text-white font-bold text-xl">{name}</h3>
                <p className="text-gray-300 text-sm mt-1">{role}</p>

                <div className="flex gap-3 mt-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <button className="w-9 h-9 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center hover:bg-amber-400 hover:border-amber-400 transition-colors">
                    <Linkedin className="w-4 h-4 text-amber-400 group-hover:text-black" />
                  </button>
                  <button className="w-9 h-9 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center hover:bg-amber-400 hover:border-amber-400 transition-colors">
                    <Mail className="w-4 h-4 text-amber-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
