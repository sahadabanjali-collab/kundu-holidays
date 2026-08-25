import React, { useState } from 'react';
import { Destination } from '../../types';
import { useRouter } from '../../context/RouterContext';
import { BookingForm } from './BookingForm';
import {
  MapPin,
  Globe,
  Calendar,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronDown,
  Sparkles,
  ArrowLeft,
  Share2,
  Clock,
  ShieldCheck,
  FileText,
  Phone,
  Mail,
  Maximize2,
  X,
  Bus,
  Utensils,
  Tag,
  Award
} from 'lucide-react';

interface DestinationDetailProps {
  destination: Destination;
}

export const DestinationDetail: React.FC<DestinationDetailProps> = ({ destination }) => {
  const { navigate, openBookingModal } = useRouter();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);
  const [showPosterModal, setShowPosterModal] = useState(false);

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const festival = destination.festivalPackage;

  return (
    <div id={`destination-page-${destination.slug}`} className="min-h-screen bg-slate-50 pb-20">
      {/* Destination Hero Banner */}
      <section className="relative w-full h-[380px] sm:h-[460px] md:h-[500px] bg-slate-900 overflow-hidden">
        <img
          src={destination.heroImage}
          alt={`${destination.name} travel tour by Kundu Holidays & Events`}
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-[#0B2545]/40 to-black/40" />

        {/* Back Link & Breadcrumbs */}
        <div className="absolute top-6 left-4 sm:left-8 z-20">
          <button
            onClick={() => navigate('/destinations')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/20 text-xs font-bold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-amber-400" />
            <span>Back to All Destinations</span>
          </button>
        </div>

        {/* Hero Bottom Content */}
        <div className="absolute bottom-8 inset-x-0 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-md ${
                  destination.category === 'Domestic'
                    ? 'bg-amber-500 text-white'
                    : 'bg-sky-600 text-white'
                }`}
              >
                {destination.category === 'Domestic' ? (
                  <MapPin className="w-3.5 h-3.5" />
                ) : (
                  <Globe className="w-3.5 h-3.5" />
                )}
                {destination.category} Tour
              </span>

              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold">
                <MapPin className="w-3 h-3 text-amber-400" />
                {destination.stateOrCountry}
              </span>

              {destination.featuredPrice && (
                <span className="inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold shadow-md">
                  <Tag className="w-3.5 h-3.5 text-slate-900" />
                  Package Starting {destination.featuredPrice}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              {destination.name} Tour Packages
            </h1>

            <p className="text-base sm:text-lg text-slate-200 font-medium max-w-3xl">
              {destination.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Main Page Layout: Left Content & Right Booking Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Festival Special Showcase, Itinerary, Highlights, Inclusions, FAQs */}
          <div className="lg:col-span-7 space-y-10">
            {/* SPECIAL FESTIVAL TOUR SHOWCASE (If Available, e.g. Sundarban Ilish Utsav) */}
            {festival && (
              <div
                id="festival-package-card"
                className="bg-gradient-to-br from-amber-50 via-white to-amber-100/50 rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-amber-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-36 h-36 bg-amber-400/20 rounded-full blur-2xl pointer-events-none" />

                {/* Festival Header Badge */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500 text-white text-xs font-extrabold uppercase tracking-wider shadow-sm">
                    <Sparkles className="w-4 h-4" />
                    <span>Special Featured Festival Tour</span>
                  </div>
                  <div className="px-3.5 py-1 rounded-full bg-red-600 text-white text-xs font-extrabold animate-pulse">
                    সীমিত সিট (Limited Seats!)
                  </div>
                </div>

                {/* Title & Bengali Banner */}
                <div className="space-y-1.5 mb-6">
                  {festival.bengaliTitle && (
                    <div className="text-2xl sm:text-3xl font-black text-red-700 tracking-tight">
                      {festival.bengaliTitle} ({festival.duration})
                    </div>
                  )}
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2545]">
                    {festival.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-amber-900/90 italic">
                    &quot;{festival.tagline}&quot;
                  </p>
                </div>

                {/* Poster Image and Key Highlights Split Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center mb-6">
                  {/* Poster Thumbnail with Enlarge Trigger */}
                  <div className="sm:col-span-5 relative group cursor-pointer" onClick={() => setShowPosterModal(true)}>
                    <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-amber-400 bg-black aspect-[3/4] relative">
                      <img
                        src={festival.posterImage}
                        alt={`${destination.name} - ${festival.title} Official Brochure`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 text-white text-xs font-bold shadow-lg">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>View Official Poster</span>
                        </span>
                      </div>
                    </div>
                    <p className="text-[11px] text-center text-slate-500 mt-2 font-medium">
                      Click poster to enlarge full brochure
                    </p>
                  </div>

                  {/* Festival Tour Specs */}
                  <div className="sm:col-span-7 space-y-3.5">
                    {/* Price Card */}
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-red-600 to-amber-600 text-white shadow-md">
                      <div className="text-xs font-bold uppercase tracking-wider text-amber-200">
                        Special Package Cost
                      </div>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="text-3xl sm:text-4xl font-black tracking-tight">
                          {festival.price}
                        </span>
                        <span className="text-xs sm:text-sm text-amber-100 font-semibold">
                          {festival.priceSubtitle}
                        </span>
                      </div>
                    </div>

                    {/* Date of Journey */}
                    <div className="flex items-start gap-3 p-3 rounded-xl bg-white border border-amber-200">
                      <Calendar className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[11px] font-bold uppercase text-slate-400">Date of Journey</div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900">
                          {festival.travelDates}
                        </div>
                      </div>
                    </div>

                    {/* Inclusions highlights */}
                    <div className="space-y-2 text-xs text-slate-700">
                      <div className="flex items-center gap-2">
                        <Bus className="w-4 h-4 text-amber-600 flex-shrink-0" />
                        <span><strong>Transport:</strong> {festival.transport}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Utensils className="w-4 h-4 text-amber-600 flex-shrink-0" />
                        <span><strong>Special Feast:</strong> {festival.menuHighlight}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span><strong>Meals & Stay:</strong> {festival.meals}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact & Booking Quick Bar */}
                <div className="bg-white/90 rounded-2xl p-4 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="space-y-1 text-center sm:text-left">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Branch: {festival.branches.join(', ')}
                    </div>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs font-bold text-slate-900">
                      <span className="inline-flex items-center gap-1 text-amber-700">
                        <Phone className="w-3.5 h-3.5" />
                        {festival.phones.join(' | ')}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => openBookingModal(`${destination.name} - ${festival.title}`)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-extrabold px-6 py-3 rounded-xl shadow-lg transition-transform transform hover:-translate-y-0.5 cursor-pointer text-sm"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book {festival.title.includes('Ilish') ? 'Ilish Utsav Package' : 'Festive Tour Package'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Overview Section */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/90 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] flex items-center gap-2">
                  <FileText className="w-5 h-5 text-amber-500" />
                  Destination Overview
                </h2>
                <button
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0B2545] p-2 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{copied ? 'Link Copied!' : 'Share'}</span>
                </button>
              </div>

              <div className="bg-amber-50/70 border border-amber-200/70 rounded-2xl p-4 text-xs font-medium text-amber-900 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Custom Tour Note:</strong> Detailed destination schedules, pricing, and custom preferences can be configured based on your travel dates.
                </span>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {destination.overviewPlaceholder}
              </p>
            </div>

            {/* Key Tour Highlights */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/90 space-y-4">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                Tour Highlights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {destination.highlightsPlaceholder.map((highlight, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200/60"
                  >
                    <CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-slate-800">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample Day-wise Itinerary Outline */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/90 space-y-4">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-500" />
                Tour Itinerary Outline
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                The itinerary structure below represents our planned tour schedule. Customized adjustments are available for private groups.
              </p>

              <div className="space-y-3 pt-2">
                {destination.itineraryPlaceholder.map((dayItem, idx) => (
                  <div
                    key={idx}
                    className="border border-slate-200 rounded-2xl p-4 bg-slate-50/60 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-bold">
                        {dayItem.day}
                      </span>
                      <h4 className="text-sm font-bold text-slate-800">
                        {dayItem.title}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-600 pl-1 leading-relaxed">
                      {dayItem.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Package Inclusions & Exclusions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Inclusions */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/90 space-y-3">
                <h4 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Package Inclusions
                </h4>
                <ul className="space-y-2 text-xs text-slate-600">
                  {destination.inclusionsPlaceholder.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exclusions */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/90 space-y-3">
                <h4 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                  <XCircle className="w-4 h-4 text-rose-500" />
                  Exclusions
                </h4>
                <ul className="space-y-2 text-xs text-slate-600">
                  {destination.exclusionsPlaceholder.map((exc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">✕</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* FAQs Section */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/90 space-y-4">
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-amber-500" />
                Frequently Asked Questions
              </h3>

              <div className="space-y-3 pt-1">
                {destination.faqPlaceholder.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div
                      key={index}
                      className="border border-slate-200 rounded-2xl overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className="w-full flex items-center justify-between p-4 text-left font-bold text-sm text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-amber-500 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-600 bg-slate-50/50 border-t border-slate-100">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Dedicated Booking / Enquiry Form */}
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            <BookingForm initialDestination={destination.name} />

            {/* Quick Contact Box */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/90 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500" />
                Instant Booking Helpline
              </h4>
              <p className="text-xs text-slate-500">
                Call our Kolkata office directly for quick queries, group discounts, or custom pickup points:
              </p>
              <div className="space-y-2 pt-1 text-xs">
                <a
                  href="tel:9051177785"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-amber-50 text-slate-800 font-bold transition-colors border border-slate-200/70"
                >
                  <span>9051177785</span>
                  <span className="text-amber-600 text-[11px]">Call Now →</span>
                </a>
                <a
                  href="tel:9836137742"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-amber-50 text-slate-800 font-bold transition-colors border border-slate-200/70"
                >
                  <span>9836137742</span>
                  <span className="text-amber-600 text-[11px]">Call Now →</span>
                </a>
                <a
                  href="tel:7001198306"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-amber-50 text-slate-800 font-bold transition-colors border border-slate-200/70"
                >
                  <span>7001198306</span>
                  <span className="text-amber-600 text-[11px]">Call Now →</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Official Poster Lightbox Modal */}
      {showPosterModal && festival && (
        <div
          id="poster-lightbox-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowPosterModal(false);
          }}
        >
          <button
            onClick={() => setShowPosterModal(false)}
            className="absolute top-5 right-5 z-50 p-2.5 rounded-full bg-white/15 hover:bg-white/30 text-white text-sm transition-colors cursor-pointer"
            aria-label="Close Poster"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-2xl max-h-[90vh] flex flex-col items-center justify-center space-y-4">
            <img
              src={festival.posterImage}
              alt={`${destination.name} - ${festival.title} Official Brochure`}
              className="max-h-[75vh] w-auto object-contain rounded-2xl shadow-2xl border border-white/20"
              referrerPolicy="no-referrer"
            />
            <div className="text-center space-y-2 text-white">
              <h3 className="text-lg sm:text-xl font-bold">
                {festival.bengaliTitle} — {festival.title}
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setShowPosterModal(false);
                    openBookingModal(`${destination.name} - ${festival.title}`);
                  }}
                  className="px-6 py-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 text-white text-xs font-bold shadow-lg"
                >
                  Book Package ({festival.price})
                </button>
                <a
                  href="tel:9051177785"
                  className="px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold border border-white/30"
                >
                  Call 9051177785
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

