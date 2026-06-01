import { useState, useEffect } from 'react';
import { Menu, X, Wrench } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { logo } from '../assets/assets';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Spare Parts', path: '/spare-parts' },
    { name: 'Ratings', path: '/ratings' },
    { name: 'Blog', path: '/blog' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm py-3'
        : 'bg-white/80 backdrop-blur-sm py-5'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2.5 font-display font-extrabold text-xl text-navy tracking-wide shrink-0 no-underline">
          <img src={logo} alt="MusgoTech Logo" className=" h-18 w-autoobject-contain" />
        </Link>

        <ul className="hidden md:flex list-none gap-1 ml-auto">
          {links.map(l => (
            <li key={l.name}>
              <Link to={l.path}
                className={`text-sm font-medium px-3.5 py-2 rounded-md transition-all no-underline ${
                  location.pathname === l.path
                    ? 'text-navy bg-slate-100'
                    : 'text-slate-500 hover:text-navy hover:bg-slate-100'
                }`}>
                {l.name}
              </Link>
            </li>
          ))}
        </ul>

        <a href="https://wa.me/254700000000" target="_blank" rel="noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-blue text-white font-display font-semibold text-sm px-6 py-2.5 rounded-lg no-underline hover:bg-blue-bright hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue/30 transition-all shrink-0">
          Get a Quote
        </a>

        <button className="md:hidden ml-auto bg-transparent border-none text-navy cursor-pointer" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-96' : 'max-h-0'}`}>
        <div className="max-w-6xl mx-auto px- flex flex-col gap-1 pt-3 pb-4 border-t border-slate-100 mt-3">
          {links.map(l => (
            <Link key={l.name} to={l.path} onClick={() => setOpen(false)}
              className={`font-medium py-2.5 px-2 rounded-md transition-all no-underline ${
                location.pathname === l.path
                  ? 'text-navy bg-slate-100'
                  : 'text-slate-600 hover:text-navy hover:bg-slate-100'
              }`}>
              {l.name}
            </Link>
          ))}
          <a href="https://wa.me/254700000000"
            className="mt-2 flex items-center justify-center gap-2 bg-blue text-white font-display font-semibold text-sm px-6 py-3 rounded-lg no-underline">
            Get a Quote
          </a>
        </div>
      </div>
    </nav>
  );
}
