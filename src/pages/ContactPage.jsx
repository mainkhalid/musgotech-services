import { useState } from 'react';
import { MessageCircle, Phone, Mail, MapPin, Send, CheckCircle, Clock, Headphones } from 'lucide-react';
import PageHero from '../components/PageHero';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
  };

  const contactItems = [
    { icon: MessageCircle, label: 'WhatsApp', value: '0700 198 502', href: 'https://wa.me/254700198502', color: '#25d366', desc: 'Chat with us directly' },
    { icon: Phone, label: 'Phone', value: '0700 198 502 / 0739 987 636', href: 'tel:+254700198502', color: '#1d6ee6', desc: 'Call us anytime' },
    { icon: Mail, label: 'Email', value: 'musgotechofficeprint@gmail.com', href: 'mailto:musgotechofficeprint@gmail.com', color: '#0ea5e9', desc: 'Send us an email' },
    { icon: MapPin, label: 'Location', value: 'Nationwide, Kenya', href: null, color: '#f59e0b', desc: 'We serve all regions' },
  ];

  const inputClass = "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-navy text-sm font-body outline-none transition-all focus:border-blue focus:bg-white focus:shadow-[0_0_0_3px_rgba(29,110,230,0.1)] placeholder:text-slate-300";

  return (
    <>
      <PageHero
        title="Get In"
        highlight="Touch"
        description="Have a question about printing, need a repair, or looking for a specific spare part? We're here to help."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-12">

            {/* Contact Info */}
            <div className="flex flex-col gap-5">
              {contactItems.map(item => (
                <div key={item.label} className="flex items-start gap-4 bg-slate-50 rounded-xl border border-slate-200 px-5 py-5 hover:border-blue/30 hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-xl shrink-0 flex items-center justify-center border"
                    style={{ background: `${item.color}12`, borderColor: `${item.color}30` }}>
                    <item.icon size={20} style={{ color: item.color }} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium tracking-wide mb-0.5">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="font-display font-semibold text-navy text-sm no-underline hover:text-blue transition-colors">{item.value}</a>
                    ) : (
                      <p className="font-display font-semibold text-navy text-sm">{item.value}</p>
                    )}
                    <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}

              {/* Quick Contact Buttons */}
              <a href="https://wa.me/254700198502?text=Hi%20Musgotech%20Office%20Print!%20I%20need%20help."
                target="_blank" rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-wa text-white font-display font-semibold text-sm px-6 py-4 rounded-xl no-underline hover:bg-[#1fb959] hover:shadow-lg hover:shadow-[#25d366]/25 hover:-translate-y-0.5 transition-all mt-1">
                <MessageCircle size={17} /> Chat on WhatsApp Now
              </a>

              {/* Business Hours */}
              <div className="bg-navy rounded-xl p-5 text-white">
                <div className="flex items-center gap-2 mb-3">
                  <Clock size={16} className="text-blue-bright" />
                  <h4 className="font-display font-bold text-sm">Business Hours</h4>
                </div>
                <div className="flex flex-col gap-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Monday – Friday</span>
                    <span className="font-semibold">8:00 AM – 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Saturday</span>
                    <span className="font-semibold">9:00 AM – 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Sunday</span>
                    <span className="text-slate-500">Closed</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/10 text-xs text-slate-400">
                  <Headphones size={12} className="text-cyan" />
                  WhatsApp support available 24/7
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
              <h3 className="font-display font-bold text-xl text-navy mb-1">Send Us a Message</h3>
              <p className="text-slate-400 text-sm mb-6">Fill in the form and we'll get back to you within a few hours.</p>

              {sent ? (
                <div className="flex flex-col items-center justify-center gap-4 py-16 text-center min-h-[320px]">
                  <div className="w-16 h-16 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
                    <CheckCircle size={32} className="text-green-500" />
                  </div>
                  <h3 className="font-display font-extrabold text-2xl text-navy">Message Sent!</h3>
                  <p className="text-slate-500 max-w-xs">We'll get back to you within a few hours. Check your WhatsApp too!</p>
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', service: '', message: '' }); }}
                    className="text-blue text-sm font-semibold cursor-pointer bg-transparent border-none hover:underline mt-2">
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-500 tracking-wide">Your Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} placeholder="Jane Muthoni" required className={inputClass} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-500 tracking-wide">Phone / WhatsApp</label>
                      <input name="phone" value={form.phone} onChange={handleChange} placeholder="+254 7XX XXX XXX" className={inputClass} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-slate-500 tracking-wide">Email Address *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@company.co.ke" required className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-slate-500 tracking-wide">Service / Request Type *</label>
                    <select name="service" value={form.service} onChange={handleChange} required className={inputClass}>
                      <option value="">Select a service...</option>
                      <option>Digital Printing</option>
                      <option>Business Printing</option>
                      <option>Marketing Materials</option>
                      <option>Finishing Services</option>
                      <option>Printer Repair & Maintenance</option>
                      <option>Spare Parts / Copier Developer</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-slate-500 tracking-wide">Your Message *</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={5}
                      placeholder="e.g. I need a copier developer unit for a Konica Minolta Bizhub C224..."
                      required className={`${inputClass} resize-y`} />
                  </div>
                  <button type="submit" disabled={loading}
                    className="flex items-center justify-center gap-2 bg-blue text-white font-display font-semibold text-base px-6 py-4 rounded-xl border-none cursor-pointer hover:bg-blue-bright hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue/30 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none">
                    {loading ? (
                      <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-[btnSpin_0.7s_linear_infinite]" />
                    ) : <Send size={16} />}
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-16 section-tint">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="h-[300px] bg-gradient-to-br from-blue-pale to-slate-50 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="mx-auto text-blue/30 mb-3" />
                <h3 className="font-display font-bold text-navy text-lg mb-1">Serving All of Kenya</h3>
                <p className="text-slate-400 text-sm">Nairobi HQ with nationwide pickup & delivery</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
