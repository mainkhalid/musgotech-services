import { MessageCircle, Search, Wrench, CheckCircle } from 'lucide-react';

const steps = [
  { icon: MessageCircle, num: '01', title: 'Contact Us', desc: "Reach out via WhatsApp, call, or our contact form. Tell us what's wrong and we'll respond fast." },
  { icon: Search, num: '02', title: 'Diagnose', desc: "We assess the problem — remotely or on-site — and give you a clear, honest quote upfront." },
  { icon: Wrench, num: '03', title: 'We Fix It', desc: 'Our technician gets to work. Most repairs are completed within 24–48 hours.' },
  { icon: CheckCircle, num: '04', title: 'Back to Work', desc: 'Device returned in perfect condition with a service warranty. Pickup & delivery available.' },
];

export default function HowItWorks() {
  return (
    <section className="py-24 section-tint relative" id="how-it-works">
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="mb-16 reveal">
          <div className="inline-flex items-center gap-2 bg-blue/8 border border-blue/20 text-blue font-display text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full mb-5">
            Simple Process
          </div>
          <h2 className="font-display font-extrabold text-navy leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed max-w-xl">
            Four easy steps from broken to back-to-work. No jargon, no surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.num}
              className="group relative bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm hover:shadow-xl hover:shadow-blue/8 hover:-translate-y-1 transition-all duration-300 reveal"
              style={{ transitionDelay: `${i * 0.12}s` }}>

              {/* Step number */}
              <div className="font-display font-extrabold text-6xl leading-none text-slate-100 mb-4 group-hover:text-blue/15 transition-colors duration-300 select-none">
                {step.num}
              </div>

              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-blue/8 border border-blue/15 flex items-center justify-center text-blue mx-auto mb-5 transition-all duration-300 group-hover:bg-blue group-hover:text-white group-hover:scale-105">
                <step.icon size={22} />
              </div>

              <h3 className="font-display font-bold text-lg text-navy mb-3">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>

              {/* Connector arrow */}
              {i < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                  <div className="w-6 h-6 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center">
                    <span className="text-blue text-xs font-bold">›</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
