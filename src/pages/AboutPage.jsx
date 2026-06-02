import { Users, Target, Eye, Heart, Award, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';
import { blogImgs } from '../assets/assets';

const values = [
  { icon: Heart, title: 'Customer First', desc: 'Every decision we make starts with how it impacts our clients. Your satisfaction drives everything we do.' },
  { icon: Target, title: 'Precision & Quality', desc: 'We never cut corners. Only genuine parts, accurate diagnostics, and meticulous print quality make the grade.' },
  { icon: Award, title: 'Integrity', desc: 'Transparent pricing, honest assessments, and no hidden fees. What we quote is what you pay.' },
  { icon: Eye, title: 'Innovation', desc: 'We stay current with the latest printing technology and repair techniques to give you the best outcomes.' },
];

const milestones = [
  { year: '2018', title: 'Founded', desc: 'Musgotech Office Print started as a small printer repair workshop in Nairobi.' },
  { year: '2019', title: 'Expansion', desc: 'Added professional digital printing and business stationery services.' },
  { year: '2021', title: 'Parts Division', desc: 'Launched genuine spare parts supply — copier developers, fuser units, drums, and more.' },
  { year: '2023', title: 'Nationwide Reach', desc: 'Extended services across Kenya with pickup & delivery capabilities.' },
  { year: '2025', title: 'Industry Leader', desc: 'Trusted by 500+ businesses for printing, repair, and genuine parts supply.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About"
        highlight="Musgotech"
        description="Kenya's trusted partner for professional printing services, expert printer repair, and genuine spare parts supply."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue/8 border border-blue/20 text-blue font-display text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full mb-5">
                Our Story
              </div>
              <h2 className="font-display font-extrabold text-navy leading-tight mb-5" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)' }}>
                Built on <span className="gradient-text">Trust & Expertise</span>
              </h2>
              <p className="text-slate-500 leading-relaxed mb-4">
                Musgotech Office Print was founded with a simple mission: to keep Kenya's offices productive. 
                What started as a small printer repair workshop has grown into a comprehensive office solutions 
                provider trusted by hundreds of businesses nationwide.
              </p>
              <p className="text-slate-500 leading-relaxed mb-4">
                We specialize in three core areas: <strong className="text-navy">professional printing services</strong> for 
                all your document and marketing needs, <strong className="text-navy">expert printer repair & maintenance</strong> backed 
                by certified technicians, and <strong className="text-navy">genuine spare parts supply</strong> including copier 
                developers, fuser units, drum units, and toner cartridges.
              </p>
              <p className="text-slate-500 leading-relaxed">
                Every part we supply is authentic, every repair comes with a warranty, and every print job is 
                delivered to the highest standard. That's the Musgotech promise.
              </p>
            </div>

            {/* Logo / Visual  */}
            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="w-[350px] h-[350px] rounded-3xl bg-gradient-to-br from-blue-pale to-blue/10 border border-blue/15 flex items-center justify-center shadow-2xl shadow-blue/10">
                  <img src={blogImgs.blog1} alt="Musgotech Logo" className="w-full h-auto object-contain" />
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-blue/8 border border-blue/15 -z-10" style={{ transform: 'rotate(12deg)' }} />
                <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-2xl bg-cyan/8 border border-cyan/15 -z-10" style={{ transform: 'rotate(-8deg)' }} />
                {/* Stats badges */}
                <div className="absolute -top-3 -left-6 bg-white border border-slate-200 shadow-lg rounded-xl px-4 py-2.5 text-center">
                  <p className="font-display font-extrabold text-lg text-blue">500+</p>
                  <p className="text-[10px] text-slate-400 font-medium">Happy Clients</p>
                </div>
                <div className="absolute -bottom-3 -right-6 bg-white border border-slate-200 shadow-lg rounded-xl px-4 py-2.5 text-center">
                  <p className="font-display font-extrabold text-lg text-blue">7+</p>
                  <p className="text-[10px] text-slate-400 font-medium">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 section-tint">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue/8 border border-blue/20 text-blue font-display text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full mb-5">
              Our Values
            </div>
            <h2 className="font-display font-extrabold text-navy leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)' }}>
              What We <span className="gradient-text">Stand For</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(v => (
              <div key={v.title} className="group bg-white border border-slate-200 rounded-2xl p-7 text-center shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-blue/8 hover:-translate-y-1 hover:border-blue/30">
                <div className="w-14 h-14 rounded-2xl bg-blue/8 border border-blue/15 flex items-center justify-center text-blue mx-auto mb-5 transition-all duration-300 group-hover:bg-blue group-hover:text-white">
                  <v.icon size={24} />
                </div>
                <h3 className="font-display font-bold text-navy text-lg mb-2">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue/8 border border-blue/20 text-blue font-display text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full mb-5">
              Our Journey
            </div>
            <h2 className="font-display font-extrabold text-navy leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)' }}>
              Key <span className="gradient-text">Milestones</span>
            </h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue via-cyan to-slate-200" />

            <div className="flex flex-col gap-8">
              {milestones.map((m, i) => (
                <div key={m.year} className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-blue text-white flex items-center justify-center font-display font-bold text-xs shrink-0 shadow-lg shadow-blue/25 relative z-10">
                    {m.year}
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl px-6 py-4 flex-1 hover:border-blue/30 hover:shadow-md transition-all">
                    <h4 className="font-display font-bold text-navy mb-1">{m.title}</h4>
                    <p className="text-slate-500 text-sm">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Bar */}
      <section className="py-12 bg-navy">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { icon: MapPin, label: 'Location', value: 'Nationwide, Kenya' },
              { icon: Phone, label: 'Phone', value: '0700 198 502 / 0739 987 636' },
              { icon: Mail, label: 'Email', value: 'musgotechofficeprint@gmail.com' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
                  <item.icon size={18} className="text-blue-bright" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-slate-500">{item.label}</p>
                  <p className="text-white text-sm font-semibold">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to Work"
        highlight="With Us?"
        description="Whether you need printing, repairs, or genuine spare parts — we've got you covered."
      />
    </>
  );
}
