import { MessageCircle, Phone } from 'lucide-react';

export default function CTABanner({
  title = "Ready to Get Started?",
  highlight = "Contact Us Today",
  description = "Reach out via WhatsApp or call us — we're here to help.",
}) {
  return (
    <section className="relative overflow-hidden bg-[#0B1120] py-12 border-y border-white/[0.04]">
      {/* Subtle, tight background glow */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-blue-bright/10 blur-[80px] rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          
          {/* Text Content */}
          <div className="max-w-xl">
            <h2 className="font-display font-bold text-white text-xl md:text-2xl tracking-tight mb-1.5">
              {title} <span className="bg-gradient-to-r from-blue-bright to-cyan bg-clip-text text-transparent">{highlight}</span>
            </h2>
            <p className="text-slate-400 text-sm md:text-base">{description}</p>
          </div>

          {/* Compact Actions */}
          <div className="flex flex-row items-center gap-3 shrink-0 w-full sm:w-auto justify-center">
            <a 
              href="https://wa.me/254700198502" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-wa text-white font-semibold text-xs md:text-sm px-5 py-2.5 rounded-lg no-underline hover:bg-[#1fb959] active:scale-95 transition-all shadow-md shadow-[#25d366]/10"
            >
              <MessageCircle size={16} /> <span>WhatsApp</span>
            </a>

            <a 
              href="tel:+254700198502"
              className="inline-flex items-center gap-2 bg-white/[0.05] text-white border border-white/[0.08] font-semibold text-xs md:text-sm px-5 py-2.5 rounded-lg no-underline hover:bg-white/[0.1] active:scale-95 transition-all"
            >
              <Phone size={14} className="text-slate-400" /> <span>Call Now</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}