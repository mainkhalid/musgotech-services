import { MessageCircle, Phone, ArrowRight, Printer, Monitor, Cpu, CheckCircle } from 'lucide-react';
import { printerImg2, brandLogos } from '../assets/assets'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-white" id="home">
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-60 pointer-events-none" />
      {/* Soft blue radial */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle at 70% 30%, rgba(29,110,230,0.07) 0%, transparent 65%)' }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-6 w-full relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue/8 border border-blue/20 text-blue font-display text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full mb-6"
              style={{ animation: 'fadeUp 0.6s ease 0.1s forwards', opacity: 0 }}>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-[pulseDot_1.5s_ease-out_infinite]" />
              Nationwide Repair Services
            </div>

            <h1 className="font-display font-extrabold text-navy leading-[1.05] mb-5"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', animation: 'fadeUp 0.7s ease 0.2s forwards', opacity: 0 }}>
              Professional Printing &<br />
              <span className="gradient-text">Printer Maintenance</span><br />
              For Every Need
            </h1>

            <p className="text-slate-500 text-lg leading-relaxed mb-8 max-w-md"
              style={{ animation: 'fadeUp 0.7s ease 0.35s forwards', opacity: 0 }}>
              Musgotech Office Print delivers professional printing services and expert printer
              maintenance — keeping your machines running with genuine parts and accurate diagnostics.
            </p>

            <div className="flex gap-3.5 flex-wrap mb-10"
              style={{ animation: 'fadeUp 0.7s ease 0.5s forwards', opacity: 0 }}>
              <a href="https://wa.me/254700198502" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 bg-wa text-white font-display font-semibold text-sm px-7 py-3.5 rounded-xl no-underline hover:bg-[#1fb959] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#25d366]/30 transition-all">
                <MessageCircle size={17} /> WhatsApp Us
              </a>
              <a href="tel:+254700198502"
                className="inline-flex items-center gap-2 bg-white text-navy font-display font-semibold text-sm px-7 py-3.5 rounded-xl border border-slate-200 no-underline hover:border-blue hover:text-blue hover:-translate-y-0.5 hover:shadow-md transition-all">
                <Phone size={17} /> Call Now
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3" style={{ animation: 'fadeUp 0.7s ease 0.6s forwards', opacity: 0 }}>
              {['Genuine Parts', 'Fast Turnaround', 'Expert Diagnostics', 'All Major Brands'].map(b => (
                <span key={b} className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full">
                  <CheckCircle size={11} className="text-blue" /> {b}
                </span>
              ))}
            </div>
          </div>

          {/* Visual - image placeholder area */}
          <div className="hidden lg:flex items-center justify-center relative h-[460px]"
            style={{ animation: 'fadeIn 1s ease 0.4s forwards', opacity: 0 }}>

            {/* Main image card */}
            <div className="relative w-[320px] h-[340px] animate-[float_4s_ease-in-out_infinite]">
              {/* Shadow cards behind */}
              <div className="absolute inset-0 rounded-3xl bg-blue/8 border border-blue/15"
                style={{ transform: 'rotate(-5deg) translateY(12px)' }} />
              <div className="absolute inset-0 rounded-3xl bg-blue/12 border border-blue/20"
                style={{ transform: 'rotate(-2deg) translateY(5px)' }} />

              {/* Main card */}
              <div className="absolute inset-0 rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
                {/* Image placeholder */}
                <div className="flex-1 bg-gradient-to-br from-blue-pale to-blue/10 flex items-center justify-center relative">
                  <div className="text-center">
                    <img src={printerImg2} alt="Professional office printer serviced by Musgotech Office Print" className="w-full h-full object-cover" />
                  </div>
                  {/* Decorative dots */}
                  <div className="absolute top-3 right-3 flex gap-1">
                    {['bg-red-400','bg-yellow-400','bg-green-400'].map(c => (
                      <div key={c} className={`w-2 h-2 rounded-full ${c}`} />
                    ))}
                  </div>
                </div>

                {/* Card info strip */}
                <div className="px-5 py-4 border-t border-slate-100">
                  <p className="font-display font-bold text-navy text-sm">Printer Diagnostics</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-blue to-cyan animate-[barProgress_2.5s_ease-out_1s_forwards] w-0" />
                    </div>
                    <span className="text-xs text-blue font-semibold">78%</span>
                  </div>
                  <p className="text-xs text-green-500 font-medium mt-1.5">✓ System healthy</p>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-8 flex items-center gap-1.5 bg-white border border-slate-200 shadow-lg rounded-full px-3.5 py-2 text-xs font-semibold text-navy">
                <Monitor size={12} className="text-blue" /> Desktop
              </div>
              <div className="absolute -bottom-3 -left-10 flex items-center gap-1.5 bg-white border border-slate-200 shadow-lg rounded-full px-3.5 py-2 text-xs font-semibold text-navy">
                <Cpu size={12} className="text-blue" /> Toner
              </div>
            </div>

            {/* Orbit rings */}
            <div className="absolute w-[300px] h-[300px] pointer-events-none">
              <div className="absolute rounded-full border border-dashed border-blue/15 animate-[spinSlow_20s_linear_infinite]" style={{ inset: '-30px' }} />
              <div className="absolute rounded-full border border-dashed border-cyan/10 animate-[spinRev_30s_linear_infinite]" style={{ inset: '-65px' }} />
              {[
                { name: 'hp', logo: brandLogos.hp },
                { name: 'canon', logo: brandLogos.canon },
                { name: 'epson', logo: brandLogos.epson },
                { name: 'brother', logo: brandLogos.brother }
              ].map((brand, i) => (
                <div key={brand.name}
                  className="absolute top-1/2 left-1/2 -mt-6 -ml-6 w-12 h-12 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center p-1"
                  style={{ animation: `orbit${i + 1} 12s linear infinite` }}>
                  <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 flex items-center gap-2 text-xs text-slate-400 tracking-widest animate-[scrollBounce_2s_ease-in-out_infinite]">
        <span>Scroll to explore</span>
        <ArrowRight size={12} style={{ transform: 'rotate(90deg)' }} />
      </div>
    </section>
  );
}