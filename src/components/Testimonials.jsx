import { Star, Quote } from 'lucide-react';

const testimonials = [
  { name: 'Sarah M.', role: 'Office Manager, Nairobi', text: 'Our office printer was completely down during a critical deadline. Musgotech Office Print sourced the exact fuser unit and had us back up and running the same day. Incredible service.', stars: 5 },
  { name: 'James K.', role: 'Small Business Owner, Mombasa', text: "We ordered 1,000 flyers and 500 business cards. The print quality was outstanding and delivery was faster than expected. Very professional and affordable.", stars: 5 },
  { name: 'Amina W.', role: 'Marketing Executive, Nairobi', text: 'They handled our entire marketing materials order — brochures, banners, and posters — with perfect colour accuracy. The finishing quality set us apart at our exhibition.', stars: 5 },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12 reveal">
          <div className="inline-flex items-center gap-2 bg-blue/8 border border-blue/20 text-blue font-display text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full mb-5">
            Client Reviews
          </div>
          <h2 className="font-display font-extrabold text-navy leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            What Clients <span className="gradient-text">Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={t.name}
              className="group flex flex-col gap-5 bg-slate-50 border border-slate-200 rounded-2xl p-8 transition-all duration-300 hover:border-blue/30 hover:shadow-xl hover:shadow-blue/8 hover:-translate-y-1 reveal"
              style={{ transitionDelay: `${i * 0.12}s` }}>
              <Quote size={28} className="text-blue/20" />
              <p className="text-slate-600 text-sm leading-relaxed flex-1">{t.text}</p>
              <div className="flex gap-1">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} size={13} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                <div className="w-10 h-10 rounded-full bg-blue/10 border border-blue/20 flex items-center justify-center font-display font-bold text-xs text-blue shrink-0">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold text-sm text-navy">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}