import React from 'react';
import { useRouter } from '../../context/RouterContext';
import { ASSETS } from '../../assets/images';
import {
  Compass,
  Target,
  Eye,
  ShieldCheck,
  Award,
  Users,
  MapPin,
  HeartHandshake,
  CheckCircle2,
  Calendar,
  Sparkles
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { navigate, openBookingModal } = useRouter();

  const services = [
    {
      title: 'Domestic Holiday Packages',
      description: 'Carefully organized leisure trips, cultural circuits, beach holidays, and mountain expeditions across India.',
      icon: MapPin,
      bgImage: ASSETS.servicesBg.domestic,
      tag: 'India Tours'
    },
    {
      title: 'Pilgrimage & Spiritual Tours',
      description: 'Specialized arrangements for Chardham Yatra and holy shrines with reliable transport, accommodation, and assistance.',
      icon: Award,
      bgImage: ASSETS.servicesBg.pilgrimage,
      tag: 'Spiritual Yatra'
    },
    {
      title: 'International Travel & Nepal Tours',
      description: 'Hassle-free international holidays and Nepal exploration packages designed with quality local ground coordination.',
      icon: Compass,
      bgImage: ASSETS.servicesBg.international,
      tag: 'Global Journeys'
    },
    {
      title: 'Tailor-Made Family & Group Vacations',
      description: 'Custom itineraries created to accommodate families with children, senior citizens, private friend groups, and corporate outings.',
      icon: Users,
      bgImage: ASSETS.servicesBg.group,
      tag: 'Group & Family'
    },
    {
      title: 'Hotel & Resort Stays',
      description: 'Tie-ups with verified hotels, houseboats, luxury resorts, and boutique stays ensuring safety, hygiene, and comfort.',
      icon: ShieldCheck,
      bgImage: ASSETS.servicesBg.hotel,
      tag: 'Verified Stays'
    },
    {
      title: 'Event & Transport Logistics',
      description: 'End-to-end event planning, luxury AC coaches, private cabs, and memorable group travel coordination by expert tour managers.',
      icon: HeartHandshake,
      bgImage: ASSETS.servicesBg.transport,
      tag: 'Comfort Fleet'
    },
  ];

  return (
    <div id="about-us-page" className="min-h-screen bg-slate-50 pb-24">
      {/* Page Header Banner */}
      <section className="relative text-white py-24 sm:py-32 overflow-hidden">
        {/* Background Image of man enjoying Chardham scene */}
        <div className="absolute inset-0 z-0">
          <img
            src={ASSETS.aboutHeroBg}
            alt="Traveler enjoying the majestic Chardham Himalayan mountain view"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {/* Subtle natural dark overlay for text legibility without color cast */}
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/30" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-amber-300 text-xs font-bold uppercase tracking-wider shadow-lg">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>Discover Our Story</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
            About Kundu Holidays & Events
          </h1>
          <p className="text-base sm:text-xl text-white max-w-2xl mx-auto font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-relaxed">
            Tour & Travel Company committed to crafting memorable domestic and international travel experiences with trust, comfort, and personalized care.
          </p>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-16">
        {/* About Company & Image Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>About Kundu Holidays & Events</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545] tracking-tight leading-tight">
              Your Trusted Companion for Every Journey
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              <strong>Kundu Holidays & Events — Tour & Travel Company</strong> is dedicated to delivering memorable holiday and pilgrimage experiences. We bring together thoughtful itinerary design, dependable ground transport, verified hotel partnerships, and attentive customer service.
            </p>
            <p className="text-sm text-slate-500 leading-relaxed">
              From the serene backwaters of Kerala and the majestic Himalayan valleys of Himachal Pradesh to the spiritual paths of Chardham, the wilderness of Sundarban, royal Rajasthan, and the picturesque mountain kingdom of Nepal, we handle every detail with dedication and care.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => openBookingModal()}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold px-6 py-3 rounded-xl shadow-md transition-colors cursor-pointer text-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>Enquire For A Tour</span>
              </button>
              <button
                onClick={() => navigate('/destinations')}
                className="inline-flex items-center gap-2 bg-white text-[#0B2545] border border-slate-200 hover:bg-slate-50 font-bold px-6 py-3 rounded-xl transition-colors cursor-pointer text-sm"
              >
                <span>View Destinations</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={ASSETS.destinations.himachal}
                alt="Himachal mountain landscape with snow peaks by Kundu Holidays & Events"
                className="w-full h-[360px] sm:h-[420px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white p-4 rounded-2xl bg-black/40 backdrop-blur-md border border-white/20">
                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Quality Travel Management
                </div>
                <div className="text-sm font-semibold text-white">
                  Creating unforgettable holiday memories across iconic destinations.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="rounded-3xl p-8 sm:p-10 shadow-lg border-0 border-transparent space-y-4 relative overflow-hidden group min-h-[280px] flex flex-col justify-end text-white bg-slate-900">
            <img
              src={ASSETS.aboutMissionBg}
              alt="Kundu Holidays Mission background - inspiring morning sunrise landscape"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Even, soft natural overlay without harsh black bands */}
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[0.5px]" />
            
            <div className="relative z-10 space-y-3">
              <div className="w-13 h-13 rounded-2xl bg-black/30 backdrop-blur-md text-amber-300 flex items-center justify-center font-bold shadow-sm">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-white tracking-tight drop-shadow-md">
                Our Mission
              </h3>
              <p className="text-sm sm:text-base text-white/95 leading-relaxed font-medium drop-shadow-sm">
                Our mission is to provide reliable, comfortable, and culturally enriching travel experiences for individuals, families, and groups. We aim to take the stress out of travel planning by offering tailored itineraries, prompt customer support, and transparent service at every step.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="rounded-3xl p-8 sm:p-10 shadow-lg border-0 border-transparent space-y-4 relative overflow-hidden group min-h-[280px] flex flex-col justify-end text-white bg-slate-900">
            <img
              src={ASSETS.aboutVisionBg}
              alt="Kundu Holidays Vision background - majestic high mountain horizons"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Even, soft natural overlay without harsh black bands */}
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[0.5px]" />
            
            <div className="relative z-10 space-y-3">
              <div className="w-13 h-13 rounded-2xl bg-black/30 backdrop-blur-md text-sky-300 flex items-center justify-center font-bold shadow-sm">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-white tracking-tight drop-shadow-md">
                Our Vision
              </h3>
              <p className="text-sm sm:text-base text-white/95 leading-relaxed font-medium drop-shadow-sm">
                Our vision is to become one of the most trusted and preferred tour and travel companies for domestic and international tourism, celebrated for our personalized customer care, high safety standards, and innovative holiday packages.
              </p>
            </div>
          </div>
        </section>

        {/* Our Services Grid */}
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#0B2545] text-xs font-bold uppercase tracking-wider border border-blue-200">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              <span>What We Offer</span>
            </div>
            <h2 className="text-3xl font-extrabold text-[#0B2545] tracking-tight">
              Our Travel & Event Services
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              Comprehensive travel management designed to meet diverse vacation preferences and requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="rounded-3xl p-6 sm:p-7 shadow-md hover:shadow-xl transition-all duration-300 space-y-4 relative overflow-hidden group min-h-[280px] flex flex-col justify-between border-0 border-transparent bg-slate-900"
                >
                  {/* Background Image */}
                  <img
                    src={service.bgImage}
                    alt={`${service.title} by Kundu Holidays & Events`}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                    referrerPolicy="no-referrer"
                  />
                  {/* Even soft overlay without bottom dark gradient bar */}
                  <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[0.5px]" />

                  {/* Top Bar with Icon and Tag */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-black/40 backdrop-blur-md text-amber-300 flex items-center justify-center shadow">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-amber-300 text-[11px] font-bold uppercase tracking-wider shadow-sm">
                      {service.tag}
                    </span>
                  </div>

                  {/* Bottom Text Details */}
                  <div className="relative z-10 space-y-1.5">
                    <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight drop-shadow-md">
                      {service.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-white/95 leading-relaxed font-medium drop-shadow-sm">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Customer Experience & Quality Commitment */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-200/90 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider border border-emerald-200">
              <HeartHandshake className="w-3.5 h-3.5 text-emerald-600" />
              <span>Quality & Commitment</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
              Customer Experience & Satisfaction
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              At Kundu Holidays & Events, customer satisfaction is our top priority. We listen closely to your expectations, budget, and timing preferences to organize seamless tours with well-coordinated ground support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm font-semibold text-slate-800">
                Transparent Pricing & No Hidden Surprises
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm font-semibold text-slate-800">
                Verified Stays & Sanitized Transport
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm font-semibold text-slate-800">
                Support Throughout Your Travel Journey
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
