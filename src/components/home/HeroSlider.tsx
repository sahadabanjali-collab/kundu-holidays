import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from '../../context/RouterContext';
import { ASSETS } from '../../assets/images';
import {
  Sparkles,
  Compass,
  Calendar,
  MapPin,
} from 'lucide-react';

export const HeroSlider: React.FC = () => {
  const { navigate, openBookingModal } = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = ASSETS.heroSlides;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Continuous smooth auto-slide rotation
  useEffect(() => {
    timerRef.current = setInterval(() => {
      nextSlide();
    }, 4500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentSlide]);

  return (
    <section
      id="hero-slider-section"
      className="relative w-full h-[540px] sm:h-[620px] md:h-[680px] lg:h-[720px] bg-slate-950 overflow-hidden select-none"
      aria-label="Featured Travel Destinations Carousel"
    >
      {/* Background Slides */}
      {slides.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={slide.id}
            id={`hero-slide-${slide.id}`}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 pointer-events-none scale-105'
            }`}
            style={{
              transitionProperty: 'opacity, transform',
              transitionDuration: '1000ms, 7000ms',
            }}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover object-center transform scale-100 transition-transform duration-7000 ease-out"
              referrerPolicy="no-referrer"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
            {/* Rich Gradient Overlay for Maximum Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-[#0B2545]/40 to-black/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30" />
          </div>
        );
      })}

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-3xl space-y-4 sm:space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-amber-300 text-xs sm:text-sm font-bold tracking-wide shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Kundu Holidays & Events — Tour & Travel Company</span>
          </div>

          {/* Main Hero Headings */}
          <div className="space-y-2 sm:space-y-3">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
              Explore India & Beyond
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl font-medium text-slate-100 leading-snug drop-shadow-md">
              Discover unforgettable journeys with Kundu Holidays & Events.
            </p>
          </div>

          {/* Dynamic Slide Subtitle & Location Tag */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-black/40 backdrop-blur-md border border-white/20 text-white max-w-xl">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>Featured Destination</span>
            </div>
            <div className="text-base sm:text-lg font-bold text-white">
              {slides[currentSlide].title}
            </div>
            <div className="text-xs sm:text-sm text-slate-200 mt-0.5 line-clamp-2">
              {slides[currentSlide].subtitle}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2">
            <button
              id="hero-btn-explore-destinations"
              onClick={() => navigate('/destinations')}
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-extrabold px-6 sm:px-8 py-3.5 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer text-sm sm:text-base border border-amber-400/40"
            >
              <Compass className="w-5 h-5 text-amber-100" />
              <span>Explore Destinations</span>
            </button>

            <button
              id="hero-btn-plan-trip"
              onClick={() => openBookingModal()}
              className="inline-flex items-center gap-2.5 bg-white/95 hover:bg-white text-[#0B2545] font-extrabold px-6 sm:px-8 py-3.5 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer text-sm sm:text-base border border-white"
            >
              <Calendar className="w-5 h-5 text-amber-600" />
              <span>Plan Your Trip</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Clean Progress Indicators */}
      <div className="absolute bottom-6 inset-x-0 z-30 flex items-center justify-center">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                index === currentSlide
                  ? 'w-7 bg-amber-400'
                  : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${index + 1}: ${slide.title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
