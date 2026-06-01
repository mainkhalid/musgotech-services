import { useState } from 'react';
import { Calendar, Clock, User, ArrowRight, ChevronLeft, Tag, Search, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';
import { MaintenanceImg, inkPack, digitalPrinting, businessPrinting, printerImg, printerImg2 } from '../assets/assets';

const categories = ['All', 'Maintenance Tips', 'Spare Parts', 'Printing Guides', 'Industry News'];

const blogPosts = [
  {
    id: 1,
    slug: 'copier-developer-replacement-guide',
    title: 'Complete Guide to Copier Developer Replacement',
    excerpt: 'Learn when and why your copier developer unit needs replacing, the warning signs to watch for, and how proper replacement extends your machine\'s lifespan.',
    category: 'Spare Parts',
    author: 'Musgotech Team',
    date: '2025-11-15',
    readTime: '8 min read',
    image: inkPack,
    featured: true,
    content: `
      <h2>What Is a Copier Developer?</h2>
      <p>A copier developer unit is one of the most critical components inside a laser printer or copier. It contains a mixture of carrier beads coated with a special resin and toner particles. Together, they form the "developer" that creates images on the photoconductor drum before transferring them onto paper.</p>
      
      <h2>Warning Signs Your Developer Needs Replacing</h2>
      <ul>
        <li><strong>Faded or light prints</strong> — Text and images appear washed out despite having sufficient toner.</li>
        <li><strong>Streaking or banding</strong> — Horizontal lines or uneven density across the page.</li>
        <li><strong>Background noise</strong> — Unwanted grey or coloured haze on white areas of the page.</li>
        <li><strong>Colour shifts</strong> — Colours no longer match expected output, especially in multi-colour prints.</li>
        <li><strong>Toner scatter</strong> — Toner appears around text edges or images instead of being cleanly defined.</li>
      </ul>

      <h2>How Often Should You Replace It?</h2>
      <p>Developer units typically last 200,000–600,000 pages depending on your print volume, coverage ratio, and environmental conditions. High-volume offices may need replacement every 12–18 months, while lower-volume users may go 2–3 years between replacements.</p>

      <h2>Why Use Genuine Developer Units?</h2>
      <p>Using genuine OEM developer units ensures proper carrier bead size, magnetic properties, and chemical coating — all of which are precisely engineered for your specific printer model. Third-party developers may seem cheaper but can cause inconsistent print quality, premature drum wear, and even machine damage.</p>

      <p>At Musgotech, we stock genuine developer units for all major brands including Konica Minolta, Ricoh, Canon, Xerox, and Kyocera. Contact us for a developer that's matched to your exact model.</p>
    `,
  },
  {
    id: 2,
    slug: 'fuser-unit-maintenance-tips',
    title: 'Fuser Unit Care: 5 Tips to Extend Its Lifespan',
    excerpt: 'Your fuser unit is what bonds toner to paper. Here are five practical tips to prevent premature failure and get the most out of this critical component.',
    category: 'Maintenance Tips',
    author: 'Musgotech Team',
    date: '2025-10-28',
    readTime: '5 min read',
    image: MaintenanceImg,
    featured: false,
    content: `
      <h2>Understanding Your Fuser Unit</h2>
      <p>The fuser unit uses heat and pressure to permanently bond toner to paper. It's one of the most-used components in any laser printer and one of the most common parts to fail if not properly maintained.</p>

      <h2>5 Tips to Extend Fuser Life</h2>
      <ol>
        <li><strong>Use recommended paper</strong> — Heavy or textured media forces the fuser to work harder, shortening its life.</li>
        <li><strong>Clean the fuser rollers</strong> — Regular cleaning with a lint-free cloth removes residue buildup.</li>
        <li><strong>Keep the printer ventilated</strong> — Overheating accelerates fuser wear.</li>
        <li><strong>Avoid frequent power cycling</strong> — Each startup heats the fuser from cold, causing thermal stress.</li>
        <li><strong>Replace on schedule</strong> — Don't wait until the fuser fails entirely; preventative replacement avoids costly downtime.</li>
      </ol>

      <p>Need a genuine fuser unit? Musgotech supplies OEM fuser assemblies for HP, Canon, Ricoh, Konica Minolta, and all major brands.</p>
    `,
  },
  {
    id: 3,
    slug: 'choosing-right-toner-cartridge',
    title: 'OEM vs Compatible Toner: Making the Right Choice',
    excerpt: 'Should you buy original toner cartridges or go with compatible alternatives? We break down the pros, cons, and when each option makes sense.',
    category: 'Spare Parts',
    author: 'Musgotech Team',
    date: '2025-10-10',
    readTime: '6 min read',
    image: printerImg2,
    featured: false,
    content: `
      <h2>The Toner Debate</h2>
      <p>Choosing between OEM (Original Equipment Manufacturer) toner and compatible/remanufactured cartridges is one of the most common decisions businesses face.</p>

      <h2>OEM Toner — Pros</h2>
      <ul>
        <li>Guaranteed compatibility and print quality</li>
        <li>Protects your printer warranty</li>
        <li>Consistent page yield</li>
        <li>Reliable colour accuracy</li>
      </ul>

      <h2>Compatible Toner — Pros</h2>
      <ul>
        <li>Significantly lower upfront cost</li>
        <li>Increasingly good quality from reputable manufacturers</li>
        <li>Suitable for high-volume, non-critical printing</li>
      </ul>

      <h2>Our Recommendation</h2>
      <p>For critical business documents, colour-accurate marketing materials, and printer longevity, we recommend genuine OEM toner. For internal drafts and high-volume everyday printing, quality compatible cartridges can be a cost-effective alternative.</p>

      <p>Musgotech stocks both OEM and premium compatible toner for all major brands. Ask us which option is best for your usage.</p>
    `,
  },
  {
    id: 4,
    slug: 'business-card-design-tips',
    title: '7 Design Tips for Professional Business Cards',
    excerpt: 'Your business card is often the first impression. Here are seven design tips to make yours stand out and leave a lasting impact.',
    category: 'Printing Guides',
    author: 'Musgotech Team',
    date: '2025-09-20',
    readTime: '4 min read',
    image: businessPrinting,
    featured: false,
    content: `
      <h2>First Impressions Matter</h2>
      <p>A well-designed business card can be the difference between a forgotten meeting and a valuable business connection.</p>

      <h2>7 Design Tips</h2>
      <ol>
        <li><strong>Keep it clean</strong> — Avoid clutter. Include only essential information.</li>
        <li><strong>Use quality card stock</strong> — 350gsm or higher feels premium and durable.</li>
        <li><strong>Choose readable fonts</strong> — At minimum 8pt for body text.</li>
        <li><strong>Include a call to action</strong> — Your WhatsApp, website, or booking link.</li>
        <li><strong>Consider finishes</strong> — Matte lamination, spot UV, or soft-touch coatings add a premium feel.</li>
        <li><strong>Make your logo prominent</strong> — It should be instantly recognizable.</li>
        <li><strong>Use both sides</strong> — The back is perfect for a tagline, QR code, or services list.</li>
      </ol>

      <p>Need professional business cards? Musgotech prints premium business cards with various finishes, starting from KSh 1,500 for 250 pieces.</p>
    `,
  },
  {
    id: 5,
    slug: 'printer-preventive-maintenance',
    title: 'Preventive Maintenance Schedule for Office Printers',
    excerpt: 'A structured maintenance routine prevents costly breakdowns and extends your printer\'s lifespan. Here\'s a practical schedule to follow.',
    category: 'Maintenance Tips',
    author: 'Musgotech Team',
    date: '2025-09-05',
    readTime: '7 min read',
    image: printerImg,
    featured: true,
    content: `
      <h2>Why Preventive Maintenance?</h2>
      <p>Regular maintenance prevents 80% of common printer failures. It's far cheaper and less disruptive than emergency repairs.</p>

      <h2>Monthly Tasks</h2>
      <ul>
        <li>Clean exterior and paper trays</li>
        <li>Check paper feed rollers for wear</li>
        <li>Verify print quality with test pages</li>
      </ul>

      <h2>Quarterly Tasks</h2>
      <ul>
        <li>Clean internal components (corona wires, transfer belt)</li>
        <li>Check fuser unit condition</li>
        <li>Inspect drum unit surface</li>
        <li>Update firmware if available</li>
      </ul>

      <h2>Annual Tasks</h2>
      <ul>
        <li>Full internal cleaning by professional technician</li>
        <li>Replace wear parts (rollers, separation pads)</li>
        <li>Developer unit inspection</li>
        <li>Calibrate colours</li>
      </ul>

      <p>Musgotech offers affordable preventive maintenance plans for all major printer brands. Let us keep your machines running at peak performance.</p>
    `,
  },
  {
    id: 6,
    slug: 'digital-vs-offset-printing',
    title: 'Digital vs Offset Printing: Which Is Right for You?',
    excerpt: 'Understanding the differences between digital and offset printing helps you choose the most cost-effective option for your project.',
    category: 'Printing Guides',
    author: 'Musgotech Team',
    date: '2025-08-22',
    readTime: '5 min read',
    image: digitalPrinting,
    featured: false,
    content: `
      <h2>Understanding the Difference</h2>
      <p>Digital printing uses toner or inkjet technology for on-demand output, while offset printing transfers ink via plates for high-volume runs.</p>

      <h2>When to Choose Digital</h2>
      <ul>
        <li>Under 500 copies</li>
        <li>Quick turnaround needed</li>
        <li>Variable data printing (personalised items)</li>
        <li>Proofing before large runs</li>
      </ul>

      <h2>When to Choose Offset</h2>
      <ul>
        <li>Over 1,000 copies</li>
        <li>Pantone colour matching required</li>
        <li>Special substrates</li>
        <li>Maximum cost efficiency at scale</li>
      </ul>

      <p>Musgotech offers professional digital printing for all your short-run and on-demand needs.</p>
    `,
  },
];

function BlogCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue/8 hover:border-blue/30 no-underline"
    >
      <div className="h-48 relative overflow-hidden bg-slate-50">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-blue/0 group-hover:bg-blue/5 transition-colors duration-300" />
        {post.featured && (
          <span className="absolute top-3 left-3 bg-blue text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-md">
            Featured
          </span>
        )}
      </div>
      <div className="p-5">
        <span className="text-[10px] font-semibold text-blue bg-blue/8 px-2 py-0.5 rounded-full uppercase tracking-wider">{post.category}</span>
        <h3 className="font-display font-bold text-navy mt-2 mb-2 leading-snug group-hover:text-blue transition-colors">{post.title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1"><Calendar size={11} /> {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            <span className="flex items-center gap-1"><Clock size={11} /> {post.readTime}</span>
          </div>
          <ArrowRight size={14} className="text-blue opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </Link>
  );
}

export function BlogListPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = blogPosts.filter(p => {
    const matchCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  const featured = blogPosts.filter(p => p.featured);

  return (
    <>
      <PageHero
        title="Blog &"
        highlight="Insights"
        description="Expert tips on printer care, spare parts, printing best practices, and industry news from the Musgotech team."
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          {/* Search + Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3.5 text-navy text-sm outline-none transition-all focus:border-blue focus:bg-white focus:shadow-[0_0_0_3px_rgba(29,110,230,0.1)] placeholder:text-slate-300"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer border ${
                  activeCategory === cat
                    ? 'bg-blue text-white border-blue shadow-md shadow-blue/20'
                    : 'bg-white text-slate-500 border-slate-200 hover:border-blue/30 hover:text-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen size={48} className="mx-auto text-slate-300 mb-4" />
              <h3 className="font-display font-bold text-navy text-lg mb-2">No Articles Found</h3>
              <p className="text-slate-400 text-sm">Try a different search term or category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(post => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  );
}

export function BlogPostPage({ slug }) {
  const post = blogPosts.find(p => p.slug === slug);
  const relatedPosts = blogPosts.filter(p => p.id !== post?.id && p.category === post?.category).slice(0, 2);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="text-center">
          <BookOpen size={48} className="mx-auto text-slate-300 mb-4" />
          <h2 className="font-display font-bold text-navy text-2xl mb-2">Article Not Found</h2>
          <p className="text-slate-400 mb-6">The article you're looking for doesn't exist.</p>
          <Link to="/blog" className="inline-flex items-center gap-2 bg-blue text-white font-display font-semibold text-sm px-6 py-3 rounded-xl no-underline hover:bg-blue-bright transition-all">
            <ChevronLeft size={16} /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageHero
        title=""
        highlight=""
        description=""
        breadcrumbs={[{ label: 'Blog', to: '/blog' }, { label: post.title }]}
      />

      <section className="py-8 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          {/* Hero image */}
          <div className="rounded-2xl overflow-hidden shadow-xl shadow-blue/8 mb-8">
            <img src={post.image} alt={post.title} className="w-full h-[300px] object-cover" />
          </div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="text-xs font-semibold text-blue bg-blue/8 px-3 py-1 rounded-full uppercase tracking-wider">{post.category}</span>
            <span className="flex items-center gap-1.5 text-xs text-slate-400"><Calendar size={12} /> {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            <span className="flex items-center gap-1.5 text-xs text-slate-400"><Clock size={12} /> {post.readTime}</span>
            <span className="flex items-center gap-1.5 text-xs text-slate-400"><User size={12} /> {post.author}</span>
          </div>

          <h1 className="font-display font-extrabold text-navy leading-tight mb-6" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)' }}>
            {post.title}
          </h1>
          <p className="text-slate-500 text-lg leading-relaxed mb-8 border-l-4 border-blue pl-5 italic">{post.excerpt}</p>

          {/* Article Body */}
          <div
            className="prose prose-slate max-w-none
              [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-navy [&_h2]:text-xl [&_h2]:mt-8 [&_h2]:mb-3
              [&_p]:text-slate-500 [&_p]:leading-relaxed [&_p]:mb-4
              [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4
              [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-4
              [&_li]:text-slate-500 [&_li]:mb-1.5 [&_li]:leading-relaxed
              [&_strong]:text-navy
            "
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Share / Back */}
          <div className="flex items-center justify-between pt-8 mt-8 border-t border-slate-200">
            <Link to="/blog" className="inline-flex items-center gap-2 text-blue font-semibold text-sm no-underline hover:underline">
              <ChevronLeft size={16} /> All Articles
            </Link>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-16">
              <h3 className="font-display font-bold text-navy text-xl mb-6">Related Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedPosts.map(p => (
                  <BlogCard key={p.id} post={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
