import { Shield, Clock, Package, ThumbsUp, Award, Headphones } from 'lucide-react';

const reasons = [
  { icon: Shield,      title: 'Genuine Parts Guaranteed',   desc: 'We source only authentic fuser units, drum units, developer assemblies, sensors, and motors — no counterfeit substitutes.' },
  { icon: Clock,       title: 'Fast Turnaround',            desc: 'Most print jobs and repair requests are completed quickly. We respect your business continuity.' },
  { icon: Package,     title: 'Exact Parts for Your Model', desc: 'We identify and supply the precise part for your specific printer model — no guesswork, no trial-and-error.' },
  { icon: ThumbsUp,    title: 'Transparent Pricing',        desc: 'No hidden fees. You get a clear cost breakdown before any work or print job begins.' },
  { icon: Award,       title: 'Expert Diagnostics',         desc: 'Years of hands-on experience across all major printer brands. We find the root cause, not just the symptom.' },
  { icon: Headphones,  title: 'WhatsApp Support',           desc: 'Reach us any time on WhatsApp. We respond fast and keep you updated from first contact to delivery.' },
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-white" id="why-us">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left sticky */}
          <div className="lg:sticky lg:top-32 reveal-left">
            <div className="inline-flex items-center gap-2 bg-blue/8 border border-blue/20 text-blue font-display text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full mb-5">
              Why Musgotech Office Print
            </div>
            <h2 className="font-display font-extrabold text-navy leading-tight mb-5" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Why Clients <span className="gradient-text">Choose Us</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-8">
              We're not just printing documents or swapping parts — we're keeping your office
              productive. Here's why businesses trust Musgotech Office Print.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[['100%', 'Genuine Parts'], ['Fast', 'Turnaround'], ['All', 'Major Brands']].map(([num, label]) => (
                <div key={label} className="bg-blue-pale rounded-xl p-4 text-center border border-blue/10">
                  <p className="font-display font-extrabold text-2xl text-blue">{num}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            <a href="https://wa.me/254700198502" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 bg-blue text-white font-display font-semibold text-sm px-7 py-3.5 rounded-xl no-underline hover:bg-blue-bright hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue/30 transition-all">
              Book a Service Today
            </a>
          </div>

          {/* Right cards */}
          <div className="flex flex-col gap-4">
            {reasons.map((r, i) => (
              <div key={r.title}
                className="group flex items-start gap-4 bg-slate-50 border border-slate-200 rounded-xl px-6 py-5 transition-all duration-300 hover:border-blue/30 hover:bg-blue-pale hover:translate-x-1.5 hover:shadow-md reveal"
                style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="w-11 h-11 rounded-xl shrink-0 bg-white border border-slate-200 flex items-center justify-center text-blue shadow-sm transition-all duration-300 group-hover:bg-blue group-hover:border-blue group-hover:text-white">
                  <r.icon size={19} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-navy mb-1">{r.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}