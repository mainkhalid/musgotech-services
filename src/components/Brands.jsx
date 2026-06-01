import { brandLogos, logo } from '../assets/assets';

const brands = [
  { name: 'HP',      color: '#0096d6', logo: brandLogos.hp      },
  { name: 'Epson',   color: '#0096d6', logo: brandLogos.epson   },
  { name: 'Canon',   color: '#cc0000', logo: brandLogos.canon   },
  { name: 'Brother', color: '#0077c0', logo: brandLogos.brother },
  { name: 'Ricoh',   color: '#c8102e' ,logo: brandLogos.ricoh   },                     
  { name: 'Xerox',   color: '#e6001a' ,logo: brandLogos.xerox   },                      
  { name: 'Kyocera', color: '#e4003b', logo: brandLogos.kyocera },
  { name: 'Lexmark', color: '#00945e' , logo: brandLogos.lexmark },                       
  { name: 'Konica',  color: '#e4002b' , logo: brandLogos.konica  },                      
  { name: 'Toshiba', color: '#e4002b', logo: brandLogos.toshiba },                      
  { name: 'Sharp',   color: '#007aff', logo: brandLogos.sharp   },
  { name: 'Samsung',    color: '#0071c5', logo: brandLogos.samsung},
];

export default function Brands() {
  return (
    <section className="py-24 section-tint" id="brands">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12 reveal">
          <div className="inline-flex items-center gap-2 bg-blue/8 border border-blue/20 text-blue font-display text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full mb-5">
            Brands We Service
          </div>
          <h2 className="font-display font-extrabold text-navy leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            We Fix <span className="gradient-text">All Major Brands</span>
          </h2>
          <p className="text-slate-500 text-lg">Don't see your printer brand? We likely service it too — just ask.</p>
        </div>

        <div className="flex flex-wrap gap-3">
          {brands.map((b, i) => (
            <div
              key={b.name}
              className="group flex items-center gap-2.5 bg-white border border-slate-200 rounded-full px-5 py-2.5 font-display font-bold text-sm text-slate-600 cursor-default shadow-sm transition-all duration-300 hover:border-blue/40 hover:text-navy hover:-translate-y-0.5 hover:shadow-md reveal"
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              {b.logo ? (
                <img
                  src={b.logo}
                  alt={b.name}
                  className="h-6 w-auto object-contain shrink-0"
                />
              ) : (
                <>
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: b.color }}
                  />
                  {b.name}
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}