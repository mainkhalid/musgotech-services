import { Printer, FileText, Megaphone, Scissors, Wrench, Package, ArrowRight } from 'lucide-react';
import { printerImg, printerImg2, digitalPrinting, MaintenanceImg, NetworkImg, businessPrinting,inkPack } from '../assets/assets';

const services = [
  { icon: Printer,   title: 'Digital Printing',            slug: 'digital-printing',             desc: 'High-quality prints for documents, reports, and more — crisp, vibrant, and professional results every time.',      tag: 'Most Popular', image: digitalPrinting },
  { icon: FileText,  title: 'Business Printing',           slug: 'business-printing',            desc: 'Business cards, letterheads, envelopes, and professional stationery that represent your brand with confidence.',    tag: null,           image: businessPrinting },
  { icon: Megaphone, title: 'Marketing Materials',         slug: 'marketing-materials',          desc: 'Flyers, brochures, banners, and posters designed to promote your business and capture attention.',                  tag: null,           image: printerImg },
  { icon: Scissors,  title: 'Finishing Services',          slug: 'finishing-services',           desc: 'Lamination, binding, and cutting for a polished, professional finish on every printed piece.',                      tag: null,           image: printerImg },
  { icon: Wrench,    title: 'Printer Repair & Maintenance',slug: 'printer-repair-maintenance',   desc: 'Preventative maintenance plans, expert diagnostics, and genuine fuser units, drum units, and developer assemblies.',tag: null,           image: MaintenanceImg },
  { icon: Package,   title: 'Parts Supply',                slug: 'parts-supply',                 desc: 'Sensors, motors, and exact genuine parts sourced for your specific printer model — no guesswork, no substitutes.',  tag: null,           image: inkPack },
];

export default function Services() {
  return (
    <section className="py-24 bg-white" id="services">
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-blue/8 border border-blue/20 text-blue font-display text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full mb-5">
            What We Fix
          </div>
          <h2 className="font-display font-extrabold text-navy leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed max-w-xl">
            From digital printing to genuine parts supply — we handle it all, professionally.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div key={s.title}
              className="group relative rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue/10 hover:border-blue/30 reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}>

              {/* Image */}
              <div className="h-48 relative border-b border-slate-100 overflow-hidden bg-slate-50">
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Subtle overlay on hover */}
                <div className="absolute inset-0 bg-blue/0 group-hover:bg-blue/8 transition-colors duration-300" />
                {s.tag && (
                  <span className="absolute top-3 right-3 bg-blue text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-md">
                    {s.tag}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="w-10 h-10 rounded-xl bg-blue/8 flex items-center justify-center text-blue mb-4 transition-all duration-300 group-hover:bg-blue group-hover:text-white">
                  <s.icon size={19} />
                </div>
                <h3 className="font-display font-bold text-lg text-navy mb-2">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">{s.desc}</p>
                <a href={`/services#${s.slug}`} className="inline-flex items-center gap-1.5 text-blue text-sm font-semibold no-underline group/link">
                  <span>Get this fixed</span>
                  <ArrowRight size={13} className="transition-transform duration-200 group-hover/link:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}