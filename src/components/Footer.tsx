import { Scale } from 'lucide-react';

const links = {
  'Practice Areas': ['Criminal Defense', 'Family Law', 'Business Law', 'Property Cases', 'Civil Litigation', 'Estate Planning'],
  'Firm': ['About Us', 'Our Attorneys', 'Case Results', 'Testimonials', 'Blog'],
  'Legal': ['Privacy Policy', 'Terms of Service', 'Disclaimer', 'Accessibility'],
};

export default function Footer() {
  return (
    <footer className="bg-[#060606] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/5">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center">
                <Scale className="w-5 h-5 text-black" />
              </div>
              <div>
                <span className="text-amber-400 font-bold text-xl">Lambert</span>
                <span className="text-white font-light text-xl ml-1">LAW</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Delivering justice-driven results since 2004. Your rights. Our mission.
            </p>
            <div className="mt-6 flex items-center gap-1 text-amber-400 text-xs">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="ml-1 text-gray-400">Currently accepting new clients</span>
            </div>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-widest">{category}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-500 text-sm hover:text-amber-400 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Lambert Law Firm. All Rights Reserved.</p>
          <p className="text-center text-xs max-w-md">
            Attorney Advertising. Prior results do not guarantee a similar outcome. This website is for informational purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
