import { useState } from 'react';
import { Search, Filter, ShoppingCart, Eye, ChevronDown, Package } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';
import { sparePartsImg } from '../assets/assets';

const categories = [
  'All Parts',
  'Copier Developers',
  'Fuser Units',
  'Drum Units',
  'Toner Cartridges',
  'Sensors & Motors',
  'Transfer Belts',
  'Feed Rollers',
  'Imaging Units',
];

const spareParts = [
  {
    id: 1,
    name: 'Developer Unit DV-512K Black',
    category: 'Copier Developers',
    brand: 'Konica Minolta',
    compatibility: 'Bizhub C224/C284/C364',
    price: 'KSh 15,500',
    image: sparePartsImg.DV310,
    inStock: true,
    popular: true,
    description: 'Genuine Konica Minolta black developer unit for vibrant, consistent prints.',
  },
  {
    id: 2,
    name: 'Developer Unit DV-311C Cyan',
    category: 'Copier Developers',
    brand: 'Konica Minolta',
    compatibility: 'Bizhub C220/C280/C360',
    price: 'KSh 14,800',
    image: sparePartsImg.xeroxDv,
    inStock: true,
    popular: false,
    description: 'Cyan developer assembly for sharp, accurate color reproduction.',
  },
  {
    id: 3,
    name: 'Developer Unit D1773025 Magenta',
    category: 'Copier Developers',
    brand: 'Ricoh',
    compatibility: 'MP C3003/C3503/C4503',
    price: 'KSh 16,200',
    image: sparePartsImg.fuserUnit1,
    inStock: true,
    popular: false,
    description: 'OEM Ricoh magenta developer for consistent density and coverage.',
  },
  {
    id: 4,
    name: 'Developer Unit DV-616Y Yellow',
    category: 'Copier Developers',
    brand: 'Konica Minolta',
    compatibility: 'Bizhub C658/C558/C458',
    price: 'KSh 18,500',
    image: sparePartsImg.DV310,
    inStock: false,
    popular: false,
    description: 'High-yield yellow developer for production-level copier systems.',
  },
  {
    id: 5,
    name: 'Fuser Assembly FM1-B291',
    category: 'Fuser Units',
    brand: 'Canon',
    compatibility: 'imageRUNNER ADVANCE C5235',
    price: 'KSh 28,000',
    image: sparePartsImg.fuserAssembly,
    inStock: true,
    popular: true,
    description: 'Original Canon fuser unit ensuring reliable heat bonding and image quality.',
  },
  {
    id: 6,
    name: 'Fuser Kit CE978A',
    category: 'Fuser Units',
    brand: 'HP',
    compatibility: 'HP Color LaserJet CP5525',
    price: 'KSh 32,500',
    image: sparePartsImg.fuserKit,
    inStock: true,
    popular: false,
    description: 'HP genuine fuser maintenance kit for extended printer life.',
  },
  {
    id: 7,
    name: 'Drum Unit DR-312',
    category: 'Drum Units',
    brand: 'Konica Minolta',
    compatibility: 'Bizhub 227/287/367',
    price: 'KSh 12,000',
    image: sparePartsImg.drumUnit,
    inStock: true,
    popular: false,
    description: 'Photoconductor drum delivering crisp text and smooth halftones.',
  },
  {
    id: 8,
    name: 'Toner Cartridge TN-324K',
    category: 'Toner Cartridges',
    brand: 'Konica Minolta',
    compatibility: 'Bizhub C258/C308/C368',
    price: 'KSh 5,800',
    image: sparePartsImg.tonerCartridge,
    inStock: true,
    popular: true,
    description: 'High-yield black toner cartridge with up to 28,000 page yield.',
  },
  {
    id: 9,
    name: 'Toner Cartridge CF258A',
    category: 'Toner Cartridges',
    brand: 'HP',
    compatibility: 'HP LaserJet Pro M404/MFP M428',
    price: 'KSh 4,200',
    image: sparePartsImg.tonerCartridge,
    inStock: true,
    popular: false,
    description: 'Standard yield HP 58A toner cartridge for everyday office printing.',
  },
  {
    id: 10,
    name: 'Paper Feed Roller Kit',
    category: 'Feed Rollers',
    brand: 'Ricoh',
    compatibility: 'MP C3003/C3503/C4503/C5503',
    price: 'KSh 3,500',
    image: sparePartsImg.printerRoller,
    inStock: true,
    popular: false,
    description: 'Replacement pickup and feed roller set to fix paper jams and misfeeds.',
  },
  {
    id: 11,
    name: 'Transfer Belt Unit A161R71311',
    category: 'Transfer Belts',
    brand: 'Konica Minolta',
    compatibility: 'Bizhub C224e/C284e/C364e',
    price: 'KSh 22,000',
    image: sparePartsImg.printerBelt,
    inStock: true,
    popular: false,
    description: 'IBT belt assembly for precise color registration and transfer.',
  },
  {
    id: 12,
    name: 'Fuser Thermistor Sensor',
    category: 'Sensors & Motors',
    brand: 'Kyocera',
    compatibility: 'TASKalfa 3252ci/4052ci',
    price: 'KSh 2,800',
    image: sparePartsImg.thermistorSensor,
    inStock: true,
    popular: false,
    description: 'Temperature sensor for fuser to maintain consistent heat control.',
  },
];

export default function SparePartsPage() {
  const [activeCategory, setActiveCategory] = useState('All Parts');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedPart, setSelectedPart] = useState(null);

  const filtered = spareParts.filter(p => {
    const matchCategory = activeCategory === 'All Parts' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.compatibility.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <>
      <PageHero
        title="Printer"
        highlight="Spare Parts"
        description="Genuine OEM parts for all major printer and copier brands. Copier developers, fuser units, drum units, toner cartridges, and more — sourced for your exact model."
        breadcrumbs={[{ label: 'Spare Parts' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          {/* Search & Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by part name, brand, or printer model..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3.5 text-navy text-sm outline-none transition-all focus:border-blue focus:bg-white focus:shadow-[0_0_0_3px_rgba(29,110,230,0.1)] placeholder:text-slate-300"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center justify-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 text-sm font-semibold text-navy cursor-pointer hover:border-blue transition-colors"
            >
              <Filter size={16} /> Filters <ChevronDown size={14} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">

            {/* Category Sidebar */}
            <aside className={`${showFilters ? 'block' : 'hidden'} md:block`}>
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sticky top-28">
                <h3 className="font-display font-bold text-sm text-navy mb-4 flex items-center gap-2">
                  <Package size={16} className="text-blue" /> Categories
                </h3>
                <div className="flex flex-col gap-1">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer border-none ${
                        activeCategory === cat
                          ? 'bg-blue text-white shadow-md shadow-blue/20'
                          : 'bg-transparent text-slate-500 hover:bg-white hover:text-navy'
                      }`}
                    >
                      {cat}
                      <span className="ml-1 text-xs opacity-70">
                        ({cat === 'All Parts' ? spareParts.length : spareParts.filter(p => p.category === cat).length})
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Parts Grid */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-slate-500">
                  Showing <span className="font-semibold text-navy">{filtered.length}</span> parts
                  {activeCategory !== 'All Parts' && <span> in <span className="text-blue font-medium">{activeCategory}</span></span>}
                </p>
              </div>

              {filtered.length === 0 ? (
                <div className="text-center py-20">
                  <Package size={48} className="mx-auto text-slate-300 mb-4" />
                  <h3 className="font-display font-bold text-navy text-lg mb-2">No Parts Found</h3>
                  <p className="text-slate-400 text-sm">Try a different search term or category.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filtered.map(part => (
                    <div
                      key={part.id}
                      className="group bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue/8 hover:border-blue/30"
                    >
                      {/* Image */}
                      <div className="h-44 bg-slate-50 relative overflow-hidden">
                        <img src={part.image} alt={part.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-blue/0 group-hover:bg-blue/5 transition-colors duration-300" />
                        {part.popular && (
                          <span className="absolute top-3 left-3 bg-blue text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-md">
                            Popular
                          </span>
                        )}
                        <span className={`absolute top-3 right-3 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-sm ${
                          part.inStock ? 'bg-green-50 text-green-600 border border-green-200' : 'bg-red-50 text-red-500 border border-red-200'
                        }`}>
                          {part.inStock ? 'In Stock' : 'Pre-Order'}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-5">
                        <span className="text-[10px] font-semibold text-blue bg-blue/8 px-2 py-0.5 rounded-full uppercase tracking-wider">{part.category}</span>
                        <h3 className="font-display font-bold text-navy text-sm mt-2 mb-1 leading-snug">{part.name}</h3>
                        <p className="text-xs text-slate-400 mb-1">{part.brand} — {part.compatibility}</p>
                        <p className="text-xs text-slate-500 leading-relaxed mb-3">{part.description}</p>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                          <span className="font-display font-extrabold text-lg text-navy">{part.price}</span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => setSelectedPart(part)}
                              className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 cursor-pointer hover:bg-blue/10 hover:text-blue hover:border-blue/30 transition-all"
                              title="Quick view"
                            >
                              <Eye size={15} />
                            </button>
                            <a
                              href={`https://wa.me/254700198502?text=Hi!%20I'm%20interested%20in%20${encodeURIComponent(part.name)}%20for%20${encodeURIComponent(part.compatibility)}`}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-1.5 bg-blue text-white text-xs font-semibold px-4 py-2 rounded-lg no-underline hover:bg-blue-bright hover:-translate-y-0.5 hover:shadow-md transition-all"
                            >
                              <ShoppingCart size={13} /> Inquire
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      {selectedPart && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4" onClick={() => setSelectedPart(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="h-52 bg-slate-50 relative">
              <img src={selectedPart.image} alt={selectedPart.name} className="w-full h-full object-cover" />
              <button onClick={() => setSelectedPart(null)} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 border border-slate-200 flex items-center justify-center text-navy cursor-pointer hover:bg-red-50 hover:text-red-500 transition-colors text-sm font-bold">✕</button>
            </div>
            <div className="p-6">
              <span className="text-[10px] font-semibold text-blue bg-blue/8 px-2 py-0.5 rounded-full uppercase tracking-wider">{selectedPart.category}</span>
              <h3 className="font-display font-bold text-xl text-navy mt-2 mb-1">{selectedPart.name}</h3>
              <p className="text-sm text-slate-400 mb-3">{selectedPart.brand} — {selectedPart.compatibility}</p>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">{selectedPart.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="font-display font-extrabold text-2xl text-navy">{selectedPart.price}</span>
                <a
                  href={`https://wa.me/254700198502?text=Hi!%20I'm%20interested%20in%20${encodeURIComponent(selectedPart.name)}%20for%20${encodeURIComponent(selectedPart.compatibility)}`}
                  target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 bg-wa text-white font-display font-semibold text-sm px-6 py-3 rounded-xl no-underline hover:bg-[#1fb959] hover:shadow-lg hover:shadow-[#25d366]/25 transition-all"
                >
                  <ShoppingCart size={16} /> Order via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <CTABanner
        title="Can't Find Your Part?"
        highlight="We'll Source It"
        description="Tell us your printer model and we'll find the exact genuine part you need — fast."
      />
    </>
  );
}
