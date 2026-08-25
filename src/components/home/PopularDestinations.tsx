import React from 'react';
import { useRouter } from '../../context/RouterContext';
import { DESTINATIONS } from '../../data/destinations';
import { MapPin, Globe, ArrowRight, Sparkles, Calendar } from 'lucide-react';

export const PopularDestinations: React.FC = () => {
  const { navigate, openBookingModal } = useRouter();

  return (
    <section id="popular-destinations-section" className="py-16 sm:py-24 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Featured Tour Packages</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545] tracking-tight">
            Popular Travel Destinations
          </h2>
          <p className="text-base text-slate-600">
            Explore our featured domestic and international travel destinations. Handcrafted itineraries and customized bookings available.
          </p>
        </div>

        {/* 6 Destination Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DESTINATIONS.map((dest) => (
            <div
              key={dest.id}
              id={`destination-card-${dest.id}`}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Image Container */}
              <div className="relative h-60 w-full overflow-hidden bg-slate-100">
                <img
                  src={dest.thumbnailImage}
                  alt={`${dest.name} travel destination by Kundu Holidays & Events`}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Category Badge & Special Price Tag */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-md pointer-events-auto ${
                      dest.category === 'Domestic'
                        ? 'bg-amber-500 text-white'
                        : 'bg-sky-600 text-white'
                    }`}
                  >
                    {dest.category === 'Domestic' ? (
                      <MapPin className="w-3 h-3" />
                    ) : (
                      <Globe className="w-3 h-3" />
                    )}
                    {dest.category} Tour
                  </span>

                  {dest.featuredPrice && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-extrabold shadow-md pointer-events-auto">
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      {dest.featuredPrice}
                    </span>
                  )}
                </div>

                {/* Destination Title on image bottom */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-2xl font-extrabold tracking-tight text-white drop-shadow-md">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-slate-200 font-medium">
                    {dest.stateOrCountry}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-xs font-semibold text-amber-700 uppercase tracking-wider mb-1">
                    {dest.tagline}
                  </div>
                  <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {dest.overviewPlaceholder}
                  </p>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    id={`btn-explore-${dest.id}`}
                    onClick={() => navigate(`/destinations/${dest.slug}`)}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0B2545] hover:bg-[#081b33] text-white font-bold py-2.5 px-4 rounded-xl text-sm transition-colors cursor-pointer"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4 text-amber-400" />
                  </button>

                  <button
                    id={`btn-enquire-${dest.id}`}
                    onClick={() => openBookingModal(dest.name)}
                    className="inline-flex items-center justify-center p-2.5 rounded-xl border border-amber-500 text-amber-600 hover:bg-amber-50 font-bold transition-colors cursor-pointer text-sm"
                    title={`Enquire for ${dest.name}`}
                    aria-label={`Enquire for ${dest.name}`}
                  >
                    <Calendar className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <button
            id="destinations-btn-view-all"
            onClick={() => navigate('/destinations')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0B2545] hover:text-amber-600 bg-white border border-slate-200 px-6 py-3 rounded-xl shadow-sm hover:shadow transition-all cursor-pointer"
          >
            <span>View All Domestic & International Destinations</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
