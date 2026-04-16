import { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const info = [
  { icon: MapPin, label: 'Address', value: '1200 Justice Ave, Suite 500, New York, NY 10001' },
  { icon: Phone, label: 'Phone', value: '+1 (212) 555-0180' },
  { icon: Mail, label: 'Email', value: 'contact@lambertlaw.com' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    const { error } = await supabase.from('contact_submissions').insert([form]);
    if (error) {
      setStatus('error');
    } else {
      setStatus('success');
      setForm({ name: '', email: '', phone: '', service: '', message: '' });
    }
  };

  return (
    <section id="contact" className="py-28 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">Get In Touch</span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-extrabold text-white">Request a Consultation</h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Your first consultation is free. Tell us about your case and we will reach out within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 flex flex-col gap-8">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">{label}</p>
                  <p className="text-white font-medium">{value}</p>
                </div>
              </div>
            ))}

            <div className="mt-4 bg-[#111] border border-white/5 rounded-2xl p-6">
              <p className="text-amber-400 font-bold text-lg mb-2">Office Hours</p>
              <div className="space-y-1 text-sm text-gray-400">
                <div className="flex justify-between"><span>Monday – Friday</span><span className="text-white">8:00 AM – 7:00 PM</span></div>
                <div className="flex justify-between"><span>Saturday</span><span className="text-white">9:00 AM – 3:00 PM</span></div>
                <div className="flex justify-between"><span>Sunday</span><span className="text-gray-500">Closed</span></div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 bg-[#111] border border-white/5 rounded-2xl p-8">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-12">
                <div className="w-16 h-16 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-amber-400" />
                </div>
                <h3 className="text-white text-2xl font-bold">Message Sent!</h3>
                <p className="text-gray-400 max-w-sm">
                  Thank you for reaching out. One of our attorneys will contact you within 24 hours.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-4 px-6 py-3 bg-amber-400 text-black font-bold rounded-full hover:bg-amber-300 transition-colors text-sm"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-gray-400 text-xs mb-2 uppercase tracking-wider">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="John Smith"
                      className="w-full bg-[#0a0a0a] border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400/50 transition-colors placeholder-gray-600"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-xs mb-2 uppercase tracking-wider">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full bg-[#0a0a0a] border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400/50 transition-colors placeholder-gray-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-gray-400 text-xs mb-2 uppercase tracking-wider">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-[#0a0a0a] border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400/50 transition-colors placeholder-gray-600"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-xs mb-2 uppercase tracking-wider">Practice Area</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400/50 transition-colors appearance-none"
                    >
                      <option value="">Select area...</option>
                      <option>Criminal Defense</option>
                      <option>Family Law</option>
                      <option>Business Law</option>
                      <option>Property & Real Estate</option>
                      <option>Civil Litigation</option>
                      <option>Estate Planning</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 text-xs mb-2 uppercase tracking-wider">Your Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Briefly describe your legal situation..."
                    className="w-full bg-[#0a0a0a] border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400/50 transition-colors placeholder-gray-600 resize-none"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-amber-400 text-black font-bold rounded-xl hover:bg-amber-300 disabled:opacity-60 transition-colors text-sm tracking-wide"
                >
                  {status === 'loading' ? (
                    <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
