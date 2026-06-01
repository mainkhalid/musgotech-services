import { useState } from 'react';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';

const faqCategories = [
  { name: 'All', count: 0 },
  { name: 'Printing Services', count: 0 },
  { name: 'Printer Repair', count: 0 },
  { name: 'Spare Parts', count: 0 },
  { name: 'Copier Developers', count: 0 },
  { name: 'Orders & Delivery', count: 0 },
];

const faqs = [
  {
    category: 'Printing Services',
    question: 'What types of printing do you offer?',
    answer: 'We offer a comprehensive range of printing services including digital printing (documents, reports), business printing (business cards, letterheads, envelopes), marketing materials (flyers, brochures, banners, posters), and finishing services (lamination, binding, cutting). We handle both small and bulk orders with fast turnaround.',
  },
  {
    category: 'Printing Services',
    question: 'What is the turnaround time for print jobs?',
    answer: 'Most standard print jobs are completed within 24 hours. For larger or more complex orders (such as custom marketing materials or bulk business cards), turnaround is typically 2–3 business days. We also offer same-day rush services for an additional fee.',
  },
  {
    category: 'Printing Services',
    question: 'Do you offer design services along with printing?',
    answer: 'Yes! We offer full design-to-print services. Our team can help with business card design, flyer layouts, brochure design, and more. Alternatively, you can provide your own print-ready files in PDF, AI, or high-resolution image formats.',
  },
  {
    category: 'Printer Repair',
    question: 'Which printer brands do you repair?',
    answer: 'We service all major brands including HP, Epson, Canon, Brother, Ricoh, Samsung, Xerox, Kyocera, Lexmark, Konica Minolta, Toshiba, and Sharp. If your brand isn\'t listed, reach out — we likely service it too.',
  },
  {
    category: 'Printer Repair',
    question: 'How long does a typical printer repair take?',
    answer: 'Most repairs are completed within 24–48 hours after diagnosis. Complex issues that require special parts may take 3–5 business days. We provide status updates throughout the repair process via WhatsApp.',
  },
  {
    category: 'Printer Repair',
    question: 'Do you offer on-site repair services?',
    answer: 'Yes, we offer both on-site and workshop-based repair services. For on-site visits, our technicians come to your office with the necessary tools and common spare parts. We also offer pickup & delivery for machines that need workshop attention.',
  },
  {
    category: 'Printer Repair',
    question: 'Do repairs come with a warranty?',
    answer: 'Absolutely. All our repairs come with a service warranty. The warranty period depends on the type of repair and parts used, typically ranging from 30 to 90 days. We use only genuine OEM parts to ensure lasting quality.',
  },
  {
    category: 'Spare Parts',
    question: 'Do you sell genuine spare parts?',
    answer: 'Yes, we exclusively source and supply genuine OEM spare parts. This includes fuser units, drum units, toner cartridges, transfer belts, feed rollers, sensors, motors, and copier developer units. Every part is verified authentic and matched to your exact printer model.',
  },
  {
    category: 'Spare Parts',
    question: 'Can you source parts for older printer models?',
    answer: 'Yes, we have extensive supplier networks that allow us to source parts for older and discontinued models. If we don\'t have it in stock, we can typically locate and order it within 3–7 business days.',
  },
  {
    category: 'Copier Developers',
    question: 'What is a copier developer unit?',
    answer: 'A copier developer is a critical component in laser printers and copiers. It contains a blend of carrier beads and toner that creates the image on the drum before it\'s transferred to paper. When the developer unit wears out, you\'ll notice faded prints, streaking, or inconsistent image density.',
  },
  {
    category: 'Copier Developers',
    question: 'How often should a copier developer be replaced?',
    answer: 'Developer units typically last 200,000–600,000 pages depending on your printer model, print volume, and coverage ratio. Signs that replacement is needed include faded output, colour shifts, streaking, or background noise on prints. We can diagnose developer health during routine maintenance.',
  },
  {
    category: 'Copier Developers',
    question: 'Do you stock developer units for all colours?',
    answer: 'Yes, we stock developer units in all four colours — Black (K), Cyan (C), Magenta (M), and Yellow (Y) — for major brands like Konica Minolta, Ricoh, Canon, Xerox, and Kyocera. If a specific model isn\'t in stock, we can order it within a few days.',
  },
  {
    category: 'Orders & Delivery',
    question: 'Do you deliver across Kenya?',
    answer: 'Yes, we offer nationwide delivery across Kenya. For Nairobi and surrounding areas, we provide same-day or next-day delivery. For other regions, delivery typically takes 2–4 business days via reliable courier partners.',
  },
  {
    category: 'Orders & Delivery',
    question: 'How do I place an order?',
    answer: 'You can place orders via WhatsApp (0700 198 502), phone call, email, or through our contact form on the website. Simply tell us what you need (part name, printer model, or print job details) and we\'ll provide a quote. Payment can be made via M-Pesa, bank transfer, or cash on delivery.',
  },
  {
    category: 'Orders & Delivery',
    question: 'What payment methods do you accept?',
    answer: 'We accept M-Pesa (Paybill & Till Number), bank transfers, cheques for corporate clients, and cash on delivery for local orders. For large orders, we can arrange flexible payment terms.',
  },
];

// Update counts
faqCategories.forEach(cat => {
  cat.count = cat.name === 'All' ? faqs.length : faqs.filter(f => f.category === cat.name).length;
});

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = faqs.filter(f => {
    const matchCategory = activeCategory === 'All' || f.category === activeCategory;
    const matchSearch = f.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <>
      <PageHero
        title="Frequently Asked"
        highlight="Questions"
        description="Find answers to common questions about our printing services, printer repair, spare parts, and copier developer units."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">

          {/* Search */}
          <div className="relative mb-8">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3.5 text-navy text-sm outline-none transition-all focus:border-blue focus:bg-white focus:shadow-[0_0_0_3px_rgba(29,110,230,0.1)] placeholder:text-slate-300"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {faqCategories.map(cat => (
              <button
                key={cat.name}
                onClick={() => { setActiveCategory(cat.name); setOpenIndex(null); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer border ${
                  activeCategory === cat.name
                    ? 'bg-blue text-white border-blue shadow-md shadow-blue/20'
                    : 'bg-white text-slate-500 border-slate-200 hover:border-blue/30 hover:text-navy'
                }`}
              >
                {cat.name} <span className="opacity-60 ml-0.5 text-xs">({cat.count})</span>
              </button>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="flex flex-col gap-3">
            {filtered.length === 0 ? (
              <div className="text-center py-16">
                <HelpCircle size={48} className="mx-auto text-slate-300 mb-4" />
                <h3 className="font-display font-bold text-navy text-lg mb-2">No Questions Found</h3>
                <p className="text-slate-400 text-sm">Try a different search term or category.</p>
              </div>
            ) : (
              filtered.map((faq, i) => (
                <div
                  key={i}
                  className={`border rounded-xl transition-all duration-300 ${
                    openIndex === i ? 'border-blue/30 bg-blue-pale/40 shadow-md shadow-blue/5' : 'border-slate-200 bg-white hover:border-blue/20'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center gap-4 px-6 py-5 text-left cursor-pointer bg-transparent border-none"
                  >
                    <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center transition-colors duration-300 ${
                      openIndex === i ? 'bg-blue text-white' : 'bg-slate-100 text-slate-400'
                    }`}>
                      <HelpCircle size={16} />
                    </div>
                    <span className={`flex-1 text-sm font-semibold transition-colors ${openIndex === i ? 'text-blue' : 'text-navy'}`}>
                      {faq.question}
                    </span>
                    <ChevronDown size={18} className={`text-slate-400 shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-180 text-blue' : ''}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-96' : 'max-h-0'}`}>
                    <div className="px-6 pb-5 pl-[4.5rem]">
                      <span className="inline-block text-[10px] font-semibold text-blue bg-blue/8 px-2 py-0.5 rounded-full uppercase tracking-wider mb-2">{faq.category}</span>
                      <p className="text-slate-500 text-sm leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-16 section-tint">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <HelpCircle size={40} className="mx-auto text-blue mb-4" />
          <h2 className="font-display font-extrabold text-navy text-2xl mb-3">Still Have Questions?</h2>
          <p className="text-slate-500 mb-6">Can't find what you're looking for? Our team is happy to help.</p>
          <a
            href="https://wa.me/254700198502?text=Hi!%20I%20have%20a%20question%20about%20your%20services."
            target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 bg-blue text-white font-display font-semibold text-sm px-7 py-3.5 rounded-xl no-underline hover:bg-blue-bright hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue/30 transition-all"
          >
            Ask Us on WhatsApp
          </a>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
