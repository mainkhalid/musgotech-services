import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PageHero({ title, highlight, description, breadcrumbs = [] }) {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-white">
      <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle at 70% 30%, rgba(29,110,230,0.06) 0%, transparent 65%)' }} />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.04) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-6 relative">
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 text-sm mb-6">
            <Link to="/" className="text-slate-400 hover:text-blue transition-colors no-underline">Home</Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <ChevronRight size={12} className="text-slate-300" />
                {crumb.to ? (
                  <Link to={crumb.to} className="text-slate-400 hover:text-blue transition-colors no-underline">{crumb.label}</Link>
                ) : (
                  <span className="text-blue font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <h1 className="font-display font-extrabold text-navy leading-tight mb-4"
          style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)' }}>
          {title} {highlight && <span className="gradient-text">{highlight}</span>}
        </h1>
        {description && (
          <p className="text-slate-500 text-lg leading-relaxed max-w-2xl">{description}</p>
        )}
      </div>
    </section>
  );
}
