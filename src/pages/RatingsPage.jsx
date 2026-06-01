import { useState } from 'react';
import { Star, ThumbsUp, Quote, Filter, User, MessageCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';

const reviews = [
  { id: 1, name: 'Sarah M.', role: 'Office Manager, Nairobi', rating: 5, date: '2025-11-01', service: 'Printer Repair', text: 'Our office printer was completely down during a critical deadline. Musgotech Office Print sourced the exact fuser unit and had us back up and running the same day. Incredible service.', helpful: 24 },
  { id: 2, name: 'James K.', role: 'Small Business Owner, Mombasa', rating: 5, date: '2025-10-15', service: 'Digital Printing', text: 'We ordered 1,000 flyers and 500 business cards. The print quality was outstanding and delivery was faster than expected. Very professional and affordable.', helpful: 18 },
  { id: 3, name: 'Amina W.', role: 'Marketing Executive, Nairobi', rating: 5, date: '2025-09-28', service: 'Marketing Materials', text: 'They handled our entire marketing materials order — brochures, banners, and posters — with perfect colour accuracy. The finishing quality set us apart at our exhibition.', helpful: 31 },
  { id: 4, name: 'Peter O.', role: 'IT Administrator, Kisumu', rating: 5, date: '2025-09-10', service: 'Parts Supply', text: 'Needed a copier developer unit urgently for our Konica Minolta Bizhub. Musgotech had the exact DV-512 in stock and shipped same day. Will definitely buy again.', helpful: 15 },
  { id: 5, name: 'Grace N.', role: 'School Administrator, Eldoret', rating: 4, date: '2025-08-20', service: 'Printer Repair', text: 'They fixed our ancient HP LaserJet that three other technicians couldn\'t repair. Very knowledgeable and honest about pricing. Took a day longer than quoted but the result was perfect.', helpful: 22 },
  { id: 6, name: 'David M.', role: 'Architect, Nairobi', rating: 5, date: '2025-08-05', service: 'Digital Printing', text: 'I print large-format architectural drawings regularly. Musgotech\'s print quality is consistently excellent — sharp lines, accurate scaling, and delivered on time.', helpful: 9 },
  { id: 7, name: 'Lucy W.', role: 'Startup Founder, Nairobi', rating: 5, date: '2025-07-18', service: 'Business Printing', text: 'Got my brand new business cards and company letterheads printed here. The soft-touch lamination on the cards feels incredible. Everyone comments on how premium they look.', helpful: 27 },
  { id: 8, name: 'Hassan A.', role: 'Procurement Officer, Mombasa', rating: 4, date: '2025-07-02', service: 'Parts Supply', text: 'We maintain a fleet of Ricoh copiers. Musgotech is our go-to for drum units, developers, and toner. Genuine parts, competitive prices, and they always verify model compatibility before shipping.', helpful: 14 },
  { id: 9, name: 'Catherine K.', role: 'Hotel Manager, Nanyuki', rating: 5, date: '2025-06-15', service: 'Finishing Services', text: 'Had our restaurant menus printed and laminated with a matte finish. They look beautiful and professional. Quick turnaround even during their busy season.', helpful: 11 },
  { id: 10, name: 'Bernard T.', role: 'NGO Director, Nairobi', rating: 5, date: '2025-05-28', service: 'Digital Printing', text: 'Musgotech printed 5,000 programme booklets for our annual conference. Colour accuracy was spot on, binding was perfect, and they delivered two days early. Exceptional service.', helpful: 33 },
  { id: 11, name: 'Faith J.', role: 'Legal Secretary, Nakuru', rating: 5, date: '2025-05-10', service: 'Printer Repair', text: 'Our Canon copier kept jamming and showing error codes. The technician diagnosed a worn transfer belt and replaced it on-site within an hour. Printer has been flawless since.', helpful: 19 },
  { id: 12, name: 'Michael O.', role: 'Real Estate Agent, Nairobi', rating: 4, date: '2025-04-22', service: 'Marketing Materials', text: 'Great quality pull-up banners for our property listings. The colours are vivid and the print is durable. Only reason for 4 stars is I wish they had more banner size options.', helpful: 8 },
];

const serviceFilters = ['All Services', 'Printer Repair', 'Digital Printing', 'Business Printing', 'Marketing Materials', 'Parts Supply', 'Finishing Services'];

const stats = {
  average: (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1),
  total: reviews.length,
  five: reviews.filter(r => r.rating === 5).length,
  four: reviews.filter(r => r.rating === 4).length,
  three: reviews.filter(r => r.rating === 3).length,
  two: reviews.filter(r => r.rating === 2).length,
  one: reviews.filter(r => r.rating === 1).length,
};

export default function RatingsPage() {
  const [activeFilter, setActiveFilter] = useState('All Services');
  const [sortBy, setSortBy] = useState('newest');

  let filtered = reviews.filter(r => activeFilter === 'All Services' || r.service === activeFilter);
  if (sortBy === 'newest') filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  if (sortBy === 'highest') filtered.sort((a, b) => b.rating - a.rating);
  if (sortBy === 'helpful') filtered.sort((a, b) => b.helpful - a.helpful);

  return (
    <>
      <PageHero
        title="Client"
        highlight="Reviews"
        description="See what our clients across Kenya have to say about our printing services, printer repairs, and genuine spare parts."
        breadcrumbs={[{ label: 'Reviews & Ratings' }]}
      />

      {/* Stats Overview */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 items-center">
            {/* Average Rating */}
            <div className="text-center lg:text-left">
              <div className="font-display font-extrabold text-7xl text-navy leading-none">{stats.average}</div>
              <div className="flex items-center justify-center lg:justify-start gap-1 my-3">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={22} fill={s <= Math.round(stats.average) ? '#f59e0b' : '#e2e8f0'} color={s <= Math.round(stats.average) ? '#f59e0b' : '#e2e8f0'} />
                ))}
              </div>
              <p className="text-slate-500 text-sm">{stats.total} verified reviews</p>
            </div>

            {/* Rating Distribution */}
            <div className="flex flex-col gap-2">
              {[5,4,3,2,1].map(rating => {
                const count = stats[['one','two','three','four','five'][rating-1]];
                const pct = (count / stats.total * 100).toFixed(0);
                return (
                  <div key={rating} className="flex items-center gap-3">
                    <div className="flex items-center gap-1 w-14 shrink-0">
                      <span className="text-sm font-semibold text-navy">{rating}</span>
                      <Star size={13} fill="#f59e0b" color="#f59e0b" />
                    </div>
                    <div className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-blue to-cyan transition-all duration-500" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs text-slate-400 w-10 text-right">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex flex-wrap gap-2 flex-1">
              {serviceFilters.map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                    activeFilter === f
                      ? 'bg-blue text-white border-blue shadow-md shadow-blue/20'
                      : 'bg-white text-slate-500 border-slate-200 hover:border-blue/30 hover:text-navy'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm text-navy appearance-auto cursor-pointer outline-none focus:border-blue"
            >
              <option value="newest">Newest First</option>
              <option value="highest">Highest Rated</option>
              <option value="helpful">Most Helpful</option>
            </select>
          </div>

          {/* Review Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map(review => (
              <div key={review.id} className="group flex flex-col gap-4 bg-slate-50 border border-slate-200 rounded-2xl p-7 transition-all duration-300 hover:border-blue/30 hover:shadow-lg hover:shadow-blue/5">
                <Quote size={24} className="text-blue/20" />
                <p className="text-slate-600 text-sm leading-relaxed flex-1">{review.text}</p>

                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={14} fill={j < review.rating ? '#f59e0b' : '#e2e8f0'} color={j < review.rating ? '#f59e0b' : '#e2e8f0'} />
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue/10 border border-blue/20 flex items-center justify-center font-display font-bold text-xs text-blue shrink-0">
                      {review.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-navy">{review.name}</p>
                      <p className="text-xs text-slate-400">{review.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-semibold text-blue bg-blue/8 px-2 py-0.5 rounded-full">{review.service}</span>
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      <ThumbsUp size={11} /> {review.helpful}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leave a Review CTA */}
      <section className="py-16 section-tint">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-1 mb-4">
            {[1,2,3,4,5].map(s => (
              <Star key={s} size={28} fill="#f59e0b" color="#f59e0b" />
            ))}
          </div>
          <h2 className="font-display font-extrabold text-navy text-2xl mb-3">Share Your Experience</h2>
          <p className="text-slate-500 mb-6">Had a great experience with Musgotech? We'd love to hear from you.</p>
          <a
            href="https://wa.me/254700198502?text=Hi!%20I'd%20like%20to%20share%20a%20review%20about%20my%20experience%20with%20Musgotech."
            target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 bg-blue text-white font-display font-semibold text-sm px-7 py-3.5 rounded-xl no-underline hover:bg-blue-bright hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue/30 transition-all"
          >
            <MessageCircle size={17} /> Leave a Review
          </a>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
