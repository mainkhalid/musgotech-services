import { MessageCircle, Phone } from 'lucide-react';

export default function CTABanner({
  title = "Ready to Get Started?",
  highlight = "Contact Us Today",
  description = "Reach out via WhatsApp or call us — we're here to help with all your printing and printer needs.",
}) {
  return (
    <section className="py-20 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(29,110,230,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(14,165,233,0.2) 0%, transparent 50%)' }} />
      <div className="max-w-3xl mx-auto px-6 text-center relative">
        <h2 className="font-display font-extrabold text-white leading-tight mb-4"
          style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
          {title} <span className="bg-gradient-to-r from-blue-bright to-cyan bg-clip-text text-transparent">{highlight}</span>
        </h2>
        <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">{description}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="https://wa.me/254700198502" target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 bg-wa text-white font-display font-semibold text-sm px-7 py-3.5 rounded-xl no-underline hover:bg-[#1fb959] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#25d366]/30 transition-all">
            <MessageCircle size={17} /> WhatsApp Us
          </a>
          <a href="tel:+254700198502"
            className="inline-flex items-center gap-2 bg-white/10 text-white font-display font-semibold text-sm px-7 py-3.5 rounded-xl border border-white/20 no-underline hover:bg-white/20 hover:-translate-y-0.5 hover:shadow-lg transition-all">
            <Phone size={17} /> Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
