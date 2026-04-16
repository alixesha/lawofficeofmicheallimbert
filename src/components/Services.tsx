import { Shield, Heart, Briefcase, Home, Gavel, FileText, ArrowUpRight } from 'lucide-react';

const services = [
  {
    icon: Shield,
    title: 'Criminal Defense',
    description:
      'Aggressive defense strategies for all criminal charges. We protect your freedom and reputation at every stage.',
  },
  {
    icon: Heart,
    title: 'Family Law',
    description:
      'Compassionate guidance through divorce, custody, and adoption. Protecting what matters most to you.',
  },
  {
    icon: Briefcase,
    title: 'Business Law',
    description:
      'Strategic legal counsel for contracts, disputes, mergers, and all aspects of corporate governance.',
  },
  {
    icon: Home,
    title: 'Property & Real Estate',
    description:
      'Expert representation in property disputes, transactions, landlord-tenant matters, and title issues.',
  },
  {
    icon: Gavel,
    title: 'Civil Litigation',
    description:
      'Tenacious courtroom advocacy for civil disputes, personal injury, and complex multi-party cases.',
  },
  {
    icon: FileText,
    title: 'Estate Planning',
    description:
      'Comprehensive wills, trusts, and estate planning to secure your legacy and protect your loved ones.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">What We Do</span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-white">Practice Areas</h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Comprehensive legal services tailored to your unique situation, backed by decades of proven results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group relative bg-[#111111] border border-white/5 rounded-2xl p-8 hover:border-amber-400/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-400/5 cursor-pointer"
            >
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowUpRight className="w-5 h-5 text-amber-400" />
              </div>

              <div className="w-14 h-14 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mb-6 group-hover:bg-amber-400/20 transition-colors duration-300">
                <Icon className="w-6 h-6 text-amber-400" />
              </div>

              <h3 className="text-white font-bold text-lg mb-3 group-hover:text-amber-400 transition-colors duration-300">
                {title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
