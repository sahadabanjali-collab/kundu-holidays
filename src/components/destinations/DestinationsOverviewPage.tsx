import React, { useState } from 'react';
import { useRouter } from '../../context/RouterContext';
import { DESTINATIONS, DOMESTIC_DESTINATIONS, INTERNATIONAL_DESTINATIONS } from '../../data/destinations';
import {
  Compass,
  MapPin,
  Globe,
  ArrowRight,
  Sparkles,
  Calendar,
  Search,
  Filter
} from 'lucide-react';

export const DestinationsOverviewPage: React.FC = () => {
  const { navigate, openBookingModal } = useRouter();
  const [filter, setFilter] = useState<'all' | 'domestic' | 'international'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDestinations = DESTINATIONS.filter((d) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'domestic' && d.category === 'Domestic') ||
      (filter === 'international' && d.category === 'International');

    const matchesSearch =
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.stateOrCountry.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.tagline.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div id="destinations-overview-page" className="min-h-screen bg-slate-50 pb-24">
      {/* Hero Header */}
      <section className="bg-[#0B2545] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>Curated Holiday & Pilgrimage Packages</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Travel Destinations
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
            Discover our premier domestic circuits across India and scenic international getaways tailored for families, couples, groups, and senior citizens.
          </p>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 relative z-20">
        <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-lg border border-slate-200/90 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center p-1 bg-slate-100 rounded-xl w-full md:w-auto">
            <button
              onClick={() => setFilter('all')}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-[#0B2545] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Destinations ({DESTINATIONS.length})
            </button>
            <button
              onClick={() => setFilter('domestic')}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filter === 'domestic'
                  ? 'bg-white text-amber-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Domestic ({DOMESTIC_DESTINATIONS.length})
            </button>
            <button
              onClick={() => setFilter('international')}
              className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filter === 'international'
                  ? 'bg-white text-sky-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              International ({INTERNATIONAL_DESTINATIONS.length})
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destination, state..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {filteredDestinations.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center text-slate-500 border border-slate-200">
            <p className="text-lg font-bold text-slate-800">No destinations found matching your search.</p>
            <button
              onClick={() => {
                setFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#0B2545] text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((dest) => (
              <div
                key={dest.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Image */}
                <div className="relative h-64 w-full overflow-hidden bg-slate-100">
                  <img
                    src={dest.thumbnailImage}
                    alt={`${dest.name} Tour Package by Kundu Holidays & Events`}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Badge */}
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

                  {/* Buttons */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      onClick={() => navigate(`/destinations/${dest.slug}`)}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0B2545] hover:bg-[#081b33] text-white font-bold py-2.5 px-4 rounded-xl text-sm transition-colors cursor-pointer"
                    >
                      <span>Explore Tour</span>
                      <ArrowRight className="w-4 h-4 text-amber-400" />
                    </button>

                    <button
                      onClick={() => openBookingModal(dest.name)}
                      className="inline-flex items-center justify-center p-2.5 rounded-xl border border-amber-500 text-amber-600 hover:bg-amber-50 font-bold transition-colors cursor-pointer text-sm"
                      title={`Enquire for ${dest.name}`}
                    >
                      <Calendar className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
