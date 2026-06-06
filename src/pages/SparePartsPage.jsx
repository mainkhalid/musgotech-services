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
    price: 'KSh 17,500',
    image: sparePartsImg.DV310,
    inStock: true,
    popular: true,
    description: 'Original Konica Minolta black developer unit for stable toner development and consistent monochrome output.',
  },
  {
    id: 2,
    name: 'Developer Unit DV-311C Cyan',
    category: 'Copier Developers',
    brand: 'Konica Minolta',
    compatibility: 'Bizhub C220/C280/C360',
    price: 'KSh 15,500',
    image: sparePartsImg.DV311C,
    inStock: true,
    popular: false,
    description: 'Cyan developer unit for accurate color reproduction and stable image density in Konica Minolta systems.',
  },
  {
    id: 3,
    name: 'Developer Unit D1773025 Magenta',
    category: 'Copier Developers',
    brand: 'Ricoh',
    compatibility: 'MP C3003/C3503/C4503',
    price: 'KSh 16,500',
    image: sparePartsImg.fuserUnit1,
    inStock: true,
    popular: false,
    description: 'Ricoh magenta developer unit ensuring smooth color balance and consistent print quality.',
  },
  {
    id: 4,
    name: 'Developer Unit DV-616Y Yellow',
    category: 'Copier Developers',
    brand: 'Konica Minolta',
    compatibility: 'Bizhub C658/C558/C458',
    price: 'KSh 19,500',
    image: sparePartsImg.DV616Yellow,
    inStock: false,
    popular: false,
    description: 'High-capacity yellow developer unit designed for production-grade Konica Minolta copiers.',
  },
  {
    id: 5,
    name: 'Fuser Assembly FM1-B291',
    category: 'Fuser Units',
    brand: 'Canon',
    compatibility: 'imageRUNNER ADVANCE C5235',
    price: 'KSh 30,000',
    image: sparePartsImg.fuserAssembly,
    inStock: true,
    popular: true,
    description: 'Canon original fuser assembly ensuring proper heat and pressure for durable toner bonding.',
  },
  {
    id: 6,
    name: 'Fuser Kit CE978A',
    category: 'Fuser Units',
    brand: 'HP',
    compatibility: 'HP Color LaserJet CP5525',
    price: 'KSh 34,000',
    image: sparePartsImg.fuserKit,
    inStock: true,
    popular: false,
    description: 'HP genuine fuser maintenance kit designed for long-lasting performance and reliability.',
  },
  {
    id: 7,
    name: 'Drum Unit DR-312',
    category: 'Drum Units',
    brand: 'Konica Minolta',
    compatibility: 'Bizhub 227/287/367',
    price: 'KSh 13,500',
    image: sparePartsImg.drumUnit,
    inStock: true,
    popular: false,
    description: 'Photoconductor drum unit for sharp text and consistent image transfer.',
  },
  {
    id: 8,
    name: 'Toner Cartridge TN-324K',
    category: 'Toner Cartridges',
    brand: 'Konica Minolta',
    compatibility: 'Bizhub C258/C308/C368',
    price: 'KSh 7,500',
    image: sparePartsImg.tonerCartridge,
    inStock: true,
    popular: true,
    description: 'High-yield black toner cartridge delivering up to 28,000 pages with consistent density.',
  },
  {
    id: 9,
    name: 'Toner Cartridge CF258A (HP 58A)',
    category: 'Toner Cartridges',
    brand: 'HP',
    compatibility: 'HP LaserJet Pro M404 / MFP M428',
    price: 'KSh 6,500',
    image: sparePartsImg.Toner58A,
    inStock: true,
    popular: false,
    description: 'HP 58A toner cartridge suitable for sharp text printing in office environments.',
  },
  {
    id: 10,
    name: 'Paper Feed Roller Kit',
    category: 'Feed Rollers',
    brand: 'Ricoh',
    compatibility: 'MP C3003/C3503/C4503/C5503',
    price: 'KSh 4,000',
    image: sparePartsImg.printerRoller,
    inStock: true,
    popular: false,
    description: 'Pickup and feed roller kit designed to eliminate paper jams and improve feeding reliability.',
  },
  {
    id: 11,
    name: 'Transfer Belt Unit A161R71311',
    category: 'Transfer Belts',
    brand: 'Konica Minolta',
    compatibility: 'Bizhub C224e/C284e/C364e',
    price: 'KSh 24,000',
    image: sparePartsImg.printerBelt,
    inStock: true,
    popular: false,
    description: 'Intermediate transfer belt unit for accurate color registration and smooth image transfer.',
  },
  {
    id: 12,
    name: 'Fuser Thermistor Sensor',
    category: 'Sensors & Motors',
    brand: 'Kyocera',
    compatibility: 'TASKalfa 3252ci/4052ci',
    price: 'KSh 3,200',
    image: sparePartsImg.thermistorSensor,
    inStock: true,
    popular: false,
    description: 'Temperature sensor ensuring stable fuser heat control and consistent print quality.',
  },
  //start edit
  {
  id: 13,
  name: 'Transfer Belt',
  category: 'Transfer Belts',
  brand: 'Ricoh',
  compatibility: 'MP C2800/C2500',
  price: 'KSh 22,000',
  image: sparePartsImg.transferBelt,
  inStock: true,
  popular: false,
  description: 'Intermediate transfer belt assembly designed for Ricoh MP C2800 and C2500 series, ensuring accurate color registration and smooth image transfer.',
},
{
  id: 14,
  name: 'FS4200 Primary Charge Roller',
  category: 'Charge Rollers',
  brand: 'Fuji Xerox',
  compatibility: 'DocuPrint P4200',
  price: 'KSh 4,500',
  image: sparePartsImg.FS4200Roller,
  inStock: true,
  popular: false,
  description: 'Primary charge roller responsible for applying a uniform electrical charge to the drum surface, helping produce sharp and consistent prints.',
},
{
  id: 15,
  name: 'Upper Fuser Roller',
  category: 'Fuser Units',
  brand: 'Generic / Compatible',
  compatibility: 'Various Canon, Ricoh and Kyocera Models',
  price: 'KSh 7,500',
  image: sparePartsImg.UpperFuserRoller,
  inStock: true,
  popular: false,
  description: 'High-quality upper fuser roller designed to maintain even heat distribution and proper toner bonding during the printing process.',
},
{
  id: 16,
  name: 'Developer Powder',
  category: 'Copier Developers',
  brand: 'Ricoh',
  compatibility: 'MP C3003/C3503/C4503',
  price: 'KSh 6,500',
  image: sparePartsImg.DeveloperPowder,
  inStock: true,
  popular: false,
  description: 'Premium Ricoh developer powder formulated to maintain stable image density, accurate color reproduction and extended developer life.',
},
{
  id: 17,
  name: 'Developer Chip',
  category: 'Copier Developers',
  brand: 'Konica Minolta',
  compatibility: 'Bizhub C224/C284/C364',
  price: 'KSh 2,000',
  image: sparePartsImg.DeveloperChip,
  inStock: true,
  popular: false,
  description: 'Replacement developer reset chip used to initialize and monitor developer units in Konica Minolta Bizhub copier systems.',
},
{
  id: 18,
  name: 'Fuser Sleeve',
  category: 'Fuser Units',
  brand: 'Canon',
  compatibility: 'imageRUNNER ADVANCE C5235',
  price: 'KSh 5,500',
  image: sparePartsImg.FuserSleeve,
  inStock: true,
  popular: false,
  description: 'Durable fuser sleeve engineered to provide smooth paper movement and efficient heat transfer for reliable print quality.',
},
{
  id: 19,
  name: 'Long-Life OPC Drum',
  category: 'Drum Units',
  brand: 'Konica Minolta',
  compatibility: 'Bizhub C220/C280/C224',
  price: 'KSh 4,500',
  image: sparePartsImg.OPCDrum,
  inStock: true,
  popular: false,
  description: 'Long-life OPC drum designed for excellent image transfer, sharp text reproduction and extended service intervals.',
},
{
  id: 20,
  name: 'Toner Kit TK-5280',
  category: 'Toner Cartridges',
  brand: 'Kyocera',
  compatibility: 'ECOSYS M6235cidn/M6635cidn/P6235cdn',
  price: 'KSh 12,500',
  image: sparePartsImg.TonerKit,
  inStock: true,
  popular: false,
  description: 'High-yield Kyocera toner kit delivering vibrant colors, sharp text output and dependable performance for busy office environments.',
},
{
  id: 21,
  name: 'Imaging Unit 013R00662',
  category: 'Imaging Units',
  brand: 'Xerox',
  compatibility: 'WorkCentre 7120/7125/7220/7225',
  price: 'KSh 18,500',
  image: sparePartsImg.xeroxDv,
  inStock: true,
  popular: true,
  description: 'Genuine Xerox imaging unit engineered to deliver sharp text, vibrant color output and consistent print quality throughout its service life.',
},
{
  id: 22,
  name: 'Imaging Unit 56F0Z00',
  category: 'Imaging Units',
  brand: 'Lexmark',
  compatibility: 'MS421dn/MS521dn/MS621dn/MX421ade/MX521ade',
  price: 'KSh 21,000',
  image: sparePartsImg.fuserUnit1,
  inStock: true,
  popular: false,
  description: 'High-yield Lexmark imaging unit designed for reliable image transfer, crisp black prints and long-lasting performance in demanding office environments.',
}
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
