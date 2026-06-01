import { Printer, FileText, Megaphone, Scissors, Wrench, Package, CheckCircle, ArrowRight, MessageCircle, Clock, Shield, Star } from 'lucide-react';
import { printerImg, printerImg2, digitalPrinting, MaintenanceImg, NetworkImg, businessPrinting, inkPack } from '../assets/assets';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';

const services = [
  {
    icon: Printer,
    title: 'Digital Printing',
    slug: 'digital-printing',
    image: digitalPrinting,
    tag: 'Most Popular',
    shortDesc: 'High-quality prints for documents, reports, and more.',
    fullDesc: 'Our digital printing service delivers crisp, vibrant, and professional results for all your document needs. From single-page reports to bulk printing runs, we use state-of-the-art digital printers that ensure consistent quality across every page.',
    features: ['Full-color & black-and-white options', 'A3/A4/custom paper sizes', 'Fast turnaround — same-day available', 'Bulk discounts for large orders', 'High-resolution 1200 DPI output'],
    pricing: 'Starting from KSh 5 per page',
  },
  {
    icon: FileText,
    title: 'Business Printing',
    slug: 'business-printing',
    image: businessPrinting,
    tag: null,
    shortDesc: 'Professional stationery that represents your brand.',
    fullDesc: 'Make a lasting first impression with professionally printed business collateral. We produce business cards, letterheads, envelopes, branded folders, and company stationery using premium card stock and finishing options.',
    features: ['Business cards (matte, glossy, textured)', 'Letterheads & branded envelopes', 'Invoice books & receipt pads', 'Company branded folders', 'Embossing & foil stamping available'],
    pricing: 'Business cards from KSh 1,500/box (250 pcs)',
  },
  {
    icon: Megaphone,
    title: 'Marketing Materials',
    slug: 'marketing-materials',
    image: printerImg,
    tag: null,
    shortDesc: 'Promotional materials that capture attention and drive results.',
    fullDesc: 'From eye-catching flyers to large-format banners, our marketing materials are designed and printed to help your brand stand out. We offer full design-to-print services with expert colour matching and premium finishes.',
    features: ['Flyers, brochures, & pamphlets', 'Pull-up & roll-up banners', 'Posters (A1, A2, custom sizes)', 'Event programmes & menus', 'Branded merchandise printing'],
    pricing: 'Flyers from KSh 3/piece (500+ qty)',
  },
  {
    icon: Scissors,
    title: 'Finishing Services',
    slug: 'finishing-services',
    image: printerImg,
    tag: null,
    shortDesc: 'Polished, professional finish on every printed piece.',
    fullDesc: 'Our finishing services add the final professional touch to your printed materials. Whether you need documents laminated for durability, reports spiral-bound for presentations, or materials precisely cut to custom dimensions.',
    features: ['Lamination (glossy, matte, soft-touch)', 'Spiral, comb & perfect binding', 'Precision cutting & trimming', 'Stapling & collating', 'Folding & creasing'],
    pricing: 'Lamination from KSh 50 per sheet',
  },
  {
    icon: Wrench,
    title: 'Printer Repair & Maintenance',
    slug: 'printer-repair',
    image: MaintenanceImg,
    tag: 'Expert Service',
    shortDesc: 'Expert diagnostics and repair for all major printer brands.',
    fullDesc: 'Our certified technicians diagnose and repair all makes and models of printers, copiers, and MFPs. We use genuine OEM parts to ensure lasting repairs and offer preventative maintenance plans to keep your machines running at peak performance.',
    features: ['On-site & remote diagnostics', 'Genuine OEM parts only', 'Fuser, drum & developer replacement', '24-48 hour typical repair time', 'Post-repair warranty included'],
    pricing: 'Diagnostics from KSh 1,500',
  },
  {
    icon: Package,
    title: 'Parts Supply',
    slug: 'parts-supply',
    image: inkPack,
    tag: null,
    shortDesc: 'Genuine spare parts sourced for your specific model.',
    fullDesc: 'We maintain a comprehensive inventory of genuine printer spare parts including copier developers, fuser units, drum units, toner cartridges, sensors, transfer belts, and feed rollers. Every part is verified authentic and matched to your exact printer model.',
    features: ['Copier developer units (all colours)', 'Fuser assemblies & maintenance kits', 'Drum & imaging units', 'Toner cartridges (OEM & compatible)', 'Sensors, motors & feed rollers'],
    pricing: 'Varies by part and model',
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our"
        highlight="Services"
        description="From professional printing to expert printer repair — we deliver quality, reliability, and fast turnaround on every job."
        breadcrumbs={[{ label: 'Services' }]}
      />

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col gap-20">
            {services.map((s, i) => (
              <div
                key={s.slug}
                id={s.slug}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 !== 0 ? 'lg:direction-rtl' : ''}`}
              >
                {/* Image */}
                <div className={`relative rounded-2xl overflow-hidden shadow-xl shadow-blue/8 ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
                  <img src={s.image} alt={s.title} className="w-full h-[340px] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/20 to-transparent" />
                  {s.tag && (
                    <span className="absolute top-4 left-4 bg-blue text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-full shadow-md">
                      {s.tag}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className={`${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                  <div className="w-12 h-12 rounded-xl bg-blue/8 border border-blue/15 flex items-center justify-center text-blue mb-5">
                    <s.icon size={22} />
                  </div>
                  <h2 className="font-display font-extrabold text-2xl text-navy mb-3">{s.title}</h2>
                  <p className="text-slate-500 leading-relaxed mb-6">{s.fullDesc}</p>

                  {/* Features */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                    {s.features.map(f => (
                      <div key={f} className="flex items-start gap-2">
                        <CheckCircle size={14} className="text-blue mt-0.5 shrink-0" />
                        <span className="text-sm text-slate-600">{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* Pricing */}
                  <div className="flex items-center gap-4 mb-6 bg-blue-pale border border-blue/10 rounded-xl px-5 py-3">
                    <Star size={18} className="text-blue" />
                    <span className="text-sm font-semibold text-navy">{s.pricing}</span>
                  </div>

                  <a
                    href={`https://wa.me/254700198502?text=Hi!%20I'm%20interested%20in%20your%20${encodeURIComponent(s.title)}%20service.`}
                    target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-blue text-white font-display font-semibold text-sm px-7 py-3.5 rounded-xl no-underline hover:bg-blue-bright hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue/30 transition-all"
                  >
                    <MessageCircle size={17} /> Get a Quote
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Metrics */}
      <section className="py-16 section-tint">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Shield, num: '100%', label: 'Genuine Parts' },
              { icon: Clock, num: '24-48h', label: 'Turnaround Time' },
              { icon: Star, num: '500+', label: 'Jobs Completed' },
              { icon: CheckCircle, num: '12+', label: 'Brands Serviced' },
            ].map(m => (
              <div key={m.label} className="text-center bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <m.icon size={28} className="mx-auto text-blue mb-3" />
                <p className="font-display font-extrabold text-3xl text-navy">{m.num}</p>
                <p className="text-xs text-slate-500 mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
