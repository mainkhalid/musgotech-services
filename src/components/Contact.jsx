import { useState } from 'react';
import { MessageCircle, Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', device: '', message: '' });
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
    { icon: MessageCircle, label: 'WhatsApp', value: '0700 198 502', href: 'https://wa.me/254700198502', color: '#25d366' },
    { icon: Phone, label: 'Phone', value: '0700 198 502 / 0739 987 636', href: 'tel:+254700198502', color: '#1d6ee6' },
    { icon: Mail, label: 'Email', value: 'musgotechofficeprint@gmail.com', href: 'mailto:musgotechofficeprint@gmail.com', color: '#0ea5e9' },
    { icon: MapPin, label: 'Serving', value: 'Nationwide, Kenya', href: null, color: '#f59e0b' },
  ];

  const inputClass = "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-navy text-sm font-body outline-none transition-all focus:border-blue focus:bg-white focus:shadow-[0_0_0_3px_rgba(29,110,230,0.1)] placeholder:text-slate-300";

  return (
    <section className="py-24 section-tint relative" id="contact">
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-blue/8 border border-blue/20 text-blue font-display text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full mb-5">
            Get In Touch
          </div>
          <h2 className="font-display font-extrabold text-navy leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Let's Get Your <span className="gradient-text">Print Job Done</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl">
            Send us a message or reach out directly — we'll get back to you fast.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 items-start">

          {/* Info */}
          <div className="flex flex-col gap-5 reveal-left">
            {contactItems.map(item => (
              <div key={item.label} className="flex items-center gap-4 bg-white rounded-xl border border-slate-200 px-5 py-4 shadow-sm">
                <div className="w-11 h-11 rounded-xl shrink-0 flex items-center justify-center border"
                  style={{ background: `${item.color}12`, borderColor: `${item.color}30` }}>
                  <item.icon size={19} style={{ color: item.color }} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium tracking-wide mb-0.5">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="font-display font-semibold text-navy text-sm no-underline hover:text-blue transition-colors">{item.value}</a>
                  ) : (
                    <p className="font-display font-semibold text-navy text-sm">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            <a href="https://wa.me/254700198502?text=Hi%20Musgotech%20Office%20Print!%20I%20need%20help%20with%20printing%20or%20my%20printer."
              target="_blank" rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-wa text-white font-display font-semibold text-sm px-6 py-4 rounded-xl no-underline hover:bg-[#1fb959] hover:shadow-lg hover:shadow-[#25d366]/25 hover:-translate-y-0.5 transition-all mt-1">
              <MessageCircle size={17} /> Chat on WhatsApp Now
            </a>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 reveal-right">
            {sent ? (
              <div className="flex flex-col items-center justify-center gap-4 py-16 text-center min-h-[320px]">
                <div className="w-16 h-16 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
                  <CheckCircle size={32} className="text-green-500" />
                </div>
                <h3 className="font-display font-extrabold text-2xl text-navy">Message Sent!</h3>
                <p className="text-slate-500 max-w-xs">We'll get back to you within a few hours. Check your WhatsApp too!</p>
              </div>
            ) : (
              <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-slate-500 tracking-wide">Your Name</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Jane Muthoni" required className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-slate-500 tracking-wide">Phone / WhatsApp</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="+254 7XX XXX XXX" className={inputClass} />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-slate-500 tracking-wide">Email Address</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@company.co.ke" required className={inputClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-slate-500 tracking-wide">Service / Request Type</label>
                  <select name="device" value={form.device} onChange={handleChange} required className={inputClass}>
                    <option value="">Select a service...</option>
                    <option>Digital Printing</option>
                    <option>Business Printing</option>
                    <option>Marketing Materials</option>
                    <option>Finishing Services</option>
                    <option>Printer Repair & Maintenance</option>
                    <option>Parts Supply</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-semibold text-slate-500 tracking-wide">Describe your print job or issue</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                    placeholder="e.g. I need 500 business cards printed, double-sided, with lamination..."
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
  );
}