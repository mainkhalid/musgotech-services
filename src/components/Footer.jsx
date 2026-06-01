import { MessageCircle, Phone, Mail, Globe, Share2, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { logo } from '../assets/assets';

export default function Footer() {
  return (
    <footer className="bg-navy pt-16 pb-8 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-blue to-transparent" />
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-">

          <div>
            <div className="flex items-center gap-2.5 font-display font-extrabold text-xl text-white mb-3">
              <img src={logo} alt="MusgoTech Logo" className=" h-20 w-auto object-contain" />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Your trusted printer and desktop repair specialist across Kenya.
            </p>
            <div className="flex gap-2">
              {[Globe, Share2, LinkIcon].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 no-underline hover:bg-blue/20 hover:border-blue/30 hover:text-blue-bright transition-all">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: 'Services', links: ['Printer Repair', 'Toner Refill', 'Desktop Repair', 'PC Upgrades', 'Network Setup', 'Maintenance'] },
            { title: 'Company', links: [
              { name: 'About Us', path: '/about' },
              { name: 'Services', path: '/services' },
              { name: 'Spare Parts', path: '/spare-parts' },
              { name: 'Blog', path: '/blog' },
              { name: 'FAQ', path: '/faq' }
            ]},
          ].map(col => (
            <div key={col.title}>
              <h4 className="font-display font-bold text-xs text-white uppercase tracking-widest mb-4 pb-3 border-b border-white/8">{col.title}</h4>
              <div className="flex flex-col gap-2.5">
                {col.links.map(l => {
                  const isString = typeof l === 'string';
                  const key = isString ? l : l.name;
                  const display = isString ? l : l.name;
                  return isString ? (
                    <a key={key} href="#services" className="text-slate-400 text-sm no-underline hover:text-white transition-colors">{display}</a>
                  ) : (
                    <Link key={key} to={l.path} className="text-slate-400 text-sm no-underline hover:text-white transition-colors">{display}</Link>
                  );
                })}
              </div>
            </div>
          ))}

          <div>
            <h4 className="font-display font-bold text-xs text-white uppercase tracking-widest mb-4 pb-3 border-b border-white/8">Contact</h4>
            <div className="flex flex-col gap-3">
              {[
                { Icon: MessageCircle, text: 'WhatsApp Us', href: 'https://wa.me/254700000000' },
                { Icon: Phone, text: '+254 700 000 000', href: 'tel:+254700000000' },
                { Icon: Mail, text: 'info@musgotech.co.ke', href: 'mailto:info@musgotech.co.ke' },
              ].map(({ Icon, text, href }) => (
                <a key={text} href={href}
                  className="flex items-center gap-2 text-slate-400 text-sm no-underline hover:text-white transition-colors">
                  <Icon size={14} /> {text}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-6 border-t border-white/8 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MUSGO TECH. All rights reserved.</p>
          <p>Designed and Developed by <a href="https://www.khalidsolutions.co.ke" className="text-slate-400 no-underline hover:text-cyan transition-colors">khalid Solutions</a>.</p>
        </div>
      </div>
    </footer>
  );
}
