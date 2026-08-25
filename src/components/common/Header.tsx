import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from '../../context/RouterContext';
import { Logo } from './Logo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { DOMESTIC_DESTINATIONS, INTERNATIONAL_DESTINATIONS } from '../../data/destinations';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Compass,
  Globe,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const Header: React.FC = () => {
  const { currentPath, navigate, openBookingModal } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [destinationsDropdownOpen, setDestinationsDropdownOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'domestic' | 'international'>('domestic');
  const [mobileDomesticOpen, setMobileDomesticOpen] = useState(true);
  const [mobileInternationalOpen, setMobileInternationalOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDestinationsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
    setDestinationsDropdownOpen(false);
  };

  const isDestinationActive = currentPath.startsWith('/destinations');

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-blue-900/10 py-1'
          : 'bg-white shadow-sm border-b border-blue-900/10 py-2'
      }`}
    >
      {/* Top Utility Announcement Bar */}
      <div id="header-top-bar" className="bg-[#0B2545] text-white text-xs font-medium py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center space-x-6 text-slate-200">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Welcome to Kundu Holidays & Events</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-sky-300" />
              <span>Domestic & International Tour Specialist</span>
            </span>
          </div>
          <div className="flex items-center gap-5 text-slate-300">
            <a
              href="https://wa.me/919051177785?text=Hello%20Kundu%20Holidays%2C%20I%20would%20like%20to%20inquire%20about%20tour%20packages."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-[#25D366] hover:text-emerald-300 font-bold transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp: 9051177785</span>
            </a>
            <a href="tel:9051177785" className="hidden sm:flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 font-semibold transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span>Call: 9051177785 / 9836137742</span>
            </a>
            <a href="mailto:kunduholidays.events@gmail.com" className="hidden lg:flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5" />
              <span>kunduholidays.events@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-20 md:h-24">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo
              variant="header"
              onClick={() => handleNavClick('/')}
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1 xl:space-x-2" aria-label="Main Navigation">
            <button
              id="nav-link-home"
              onClick={() => handleNavClick('/')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                currentPath === '/'
                  ? 'text-[#0B2545] bg-blue-50/80 font-bold border-b-2 border-amber-500'
                  : 'text-slate-700 hover:text-[#0B2545] hover:bg-slate-50'
              }`}
            >
              Home
            </button>

            <button
              id="nav-link-about"
              onClick={() => handleNavClick('/about')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                currentPath === '/about'
                  ? 'text-[#0B2545] bg-blue-50/80 font-bold border-b-2 border-amber-500'
                  : 'text-slate-700 hover:text-[#0B2545] hover:bg-slate-50'
              }`}
            >
              About Us
            </button>

            {/* Destinations Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                id="nav-dropdown-destinations-trigger"
                onClick={() => setDestinationsDropdownOpen(!destinationsDropdownOpen)}
                onMouseEnter={() => setDestinationsDropdownOpen(true)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                  isDestinationActive
                    ? 'text-[#0B2545] bg-blue-50/80 font-bold border-b-2 border-amber-500'
                    : 'text-slate-700 hover:text-[#0B2545] hover:bg-slate-50'
                }`}
                aria-expanded={destinationsDropdownOpen}
                aria-haspopup="true"
              >
                <span>Destinations</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 text-amber-500 ${
                    destinationsDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Two-Level Mega Dropdown */}
              {destinationsDropdownOpen && (
                <div
                  id="destinations-dropdown-menu"
                  onMouseLeave={() => setDestinationsDropdownOpen(false)}
                  className="absolute left-0 mt-2 w-[540px] bg-white rounded-2xl shadow-2xl border border-slate-200/90 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  {/* Category Tabs Header */}
                  <div className="grid grid-cols-2 bg-slate-50 border-b border-slate-200">
                    <button
                      id="tab-domestic-destinations"
                      onClick={() => setActiveTab('domestic')}
                      className={`flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold uppercase tracking-wider transition-colors ${
                        activeTab === 'domestic'
                          ? 'bg-white text-[#0B2545] border-b-2 border-amber-500 shadow-sm'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <MapPin className="w-4 h-4 text-amber-500" />
                      <span>Domestic Tours (5)</span>
                    </button>
                    <button
                      id="tab-international-destinations"
                      onClick={() => setActiveTab('international')}
                      className={`flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold uppercase tracking-wider transition-colors ${
                        activeTab === 'international'
                          ? 'bg-white text-[#0B2545] border-b-2 border-sky-600 shadow-sm'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <Globe className="w-4 h-4 text-sky-600" />
                      <span>International Tours (1)</span>
                    </button>
                  </div>

                  {/* Dropdown Content */}
                  <div className="p-4">
                    {activeTab === 'domestic' ? (
                      <div className="space-y-1">
                        <div className="px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                          Domestic Destinations
                        </div>
                        <div className="grid grid-cols-1 gap-1">
                          {DOMESTIC_DESTINATIONS.map((dest) => (
                            <button
                              key={dest.id}
                              id={`dropdown-link-${dest.id}`}
                              onClick={() => handleNavClick(`/destinations/${dest.slug}`)}
                              className="flex items-center justify-between p-2.5 rounded-xl text-left hover:bg-amber-50/60 transition-colors group cursor-pointer"
                            >
                              <div className="flex items-center gap-3">
                                <img
                                  src={dest.thumbnailImage}
                                  alt={dest.name}
                                  className="w-11 h-11 rounded-lg object-cover border border-slate-200 group-hover:scale-105 transition-transform"
                                  referrerPolicy="no-referrer"
                                />
                                <div>
                                  <div className="text-sm font-bold text-slate-800 group-hover:text-amber-700">
                                    {dest.name}
                                  </div>
                                  <div className="text-xs text-slate-500 line-clamp-1">
                                    {dest.tagline}
                                  </div>
                                </div>
                              </div>
                              <span className="text-xs font-semibold text-amber-600 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                                Explore <ArrowRight className="w-3.5 h-3.5" />
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <div className="px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                          International Destination
                        </div>
                        <div className="grid grid-cols-1 gap-1">
                          {INTERNATIONAL_DESTINATIONS.map((dest) => (
                            <button
                              key={dest.id}
                              id={`dropdown-link-${dest.id}`}
                              onClick={() => handleNavClick(`/destinations/${dest.slug}`)}
                              className="flex items-center justify-between p-2.5 rounded-xl text-left hover:bg-sky-50/60 transition-colors group cursor-pointer"
                            >
                              <div className="flex items-center gap-3">
                                <img
                                  src={dest.thumbnailImage}
                                  alt={dest.name}
                                  className="w-11 h-11 rounded-lg object-cover border border-slate-200 group-hover:scale-105 transition-transform"
                                  referrerPolicy="no-referrer"
                                />
                                <div>
                                  <div className="text-sm font-bold text-slate-800 group-hover:text-sky-700">
                                    {dest.name}
                                  </div>
                                  <div className="text-xs text-slate-500 line-clamp-1">
                                    {dest.tagline}
                                  </div>
                                </div>
                              </div>
                              <span className="text-xs font-semibold text-sky-600 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                                Explore <ArrowRight className="w-3.5 h-3.5" />
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Bottom All Destinations Link */}
                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between px-2">
                      <span className="text-xs text-slate-500">
                        Tailored domestic & international itineraries
                      </span>
                      <button
                        id="dropdown-view-all-destinations"
                        onClick={() => handleNavClick('/destinations')}
                        className="text-xs font-bold text-[#0B2545] hover:text-amber-600 flex items-center gap-1 cursor-pointer"
                      >
                        View All Destinations <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              id="nav-link-gallery"
              onClick={() => handleNavClick('/gallery')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                currentPath === '/gallery'
                  ? 'text-[#0B2545] bg-blue-50/80 font-bold border-b-2 border-amber-500'
                  : 'text-slate-700 hover:text-[#0B2545] hover:bg-slate-50'
              }`}
            >
              Gallery
            </button>

            <button
              id="nav-link-contact"
              onClick={() => handleNavClick('/contact')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                currentPath === '/contact'
                  ? 'text-[#0B2545] bg-blue-50/80 font-bold border-b-2 border-amber-500'
                  : 'text-slate-700 hover:text-[#0B2545] hover:bg-slate-50'
              }`}
            >
              Contact Us
            </button>
          </nav>

          {/* Quick Action Button */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              id="header-btn-whatsapp"
              href="https://wa.me/919051177785?text=Hello%20Kundu%20Holidays%2C%20I%20would%20like%20to%20inquire%20about%20tour%20packages."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold px-4 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer text-sm"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon className="w-4.5 h-4.5" />
              <span>WhatsApp</span>
            </a>

            <button
              id="header-btn-plan-trip"
              onClick={() => openBookingModal()}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer text-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Book / Enquiry</span>
            </button>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              id="mobile-btn-whatsapp"
              href="https://wa.me/919051177785?text=Hello%20Kundu%20Holidays%2C%20I%20would%20like%20to%20inquire%20about%20tour%20packages."
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#25D366] text-white shadow-sm flex items-center justify-center"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
            <button
              id="mobile-btn-quick-inquire"
              onClick={() => openBookingModal()}
              className="bg-amber-500 text-white text-xs font-bold px-3 py-2 rounded-lg shadow-sm"
            >
              Enquire
            </button>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer-menu"
          className="lg:hidden fixed inset-x-0 top-[110px] sm:top-[120px] bottom-0 bg-white/98 backdrop-blur-xl border-t border-slate-200 overflow-y-auto z-40 p-4 space-y-3 animate-in fade-in duration-200"
        >
          <div className="space-y-1">
            <button
              id="mobile-nav-home"
              onClick={() => handleNavClick('/')}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-colors ${
                currentPath === '/' ? 'bg-blue-50 text-[#0B2545]' : 'text-slate-800 hover:bg-slate-50'
              }`}
            >
              Home
            </button>

            <button
              id="mobile-nav-about"
              onClick={() => handleNavClick('/about')}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-colors ${
                currentPath === '/about' ? 'bg-blue-50 text-[#0B2545]' : 'text-slate-800 hover:bg-slate-50'
              }`}
            >
              About Us
            </button>

            {/* Mobile Destinations Accordion */}
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="bg-slate-50 px-4 py-3 font-bold text-slate-900 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-amber-500" />
                  Destinations
                </span>
                <button
                  onClick={() => handleNavClick('/destinations')}
                  className="text-xs text-amber-600 font-semibold underline"
                >
                  View All
                </button>
              </div>

              {/* Domestic section in mobile */}
              <div className="p-2 space-y-1 border-t border-slate-100">
                <button
                  onClick={() => setMobileDomesticOpen(!mobileDomesticOpen)}
                  className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold uppercase text-slate-500 hover:text-slate-800"
                >
                  <span>Domestic Tours</span>
                  <ChevronDown className={`w-4 h-4 transform ${mobileDomesticOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileDomesticOpen && (
                  <div className="pl-2 space-y-1">
                    {DOMESTIC_DESTINATIONS.map((dest) => (
                      <button
                        key={dest.id}
                        onClick={() => handleNavClick(`/destinations/${dest.slug}`)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg text-left ${
                          currentPath === `/destinations/${dest.slug}`
                            ? 'bg-amber-50 text-amber-900 font-bold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                        <span>{dest.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* International section in mobile */}
              <div className="p-2 space-y-1 border-t border-slate-100">
                <button
                  onClick={() => setMobileInternationalOpen(!mobileInternationalOpen)}
                  className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold uppercase text-slate-500 hover:text-slate-800"
                >
                  <span>International Tours</span>
                  <ChevronDown className={`w-4 h-4 transform ${mobileInternationalOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileInternationalOpen && (
                  <div className="pl-2 space-y-1">
                    {INTERNATIONAL_DESTINATIONS.map((dest) => (
                      <button
                        key={dest.id}
                        onClick={() => handleNavClick(`/destinations/${dest.slug}`)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg text-left ${
                          currentPath === `/destinations/${dest.slug}`
                            ? 'bg-sky-50 text-sky-900 font-bold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Globe className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
                        <span>{dest.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button
              id="mobile-nav-gallery"
              onClick={() => handleNavClick('/gallery')}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-colors ${
                currentPath === '/gallery' ? 'bg-blue-50 text-[#0B2545]' : 'text-slate-800 hover:bg-slate-50'
              }`}
            >
              Gallery
            </button>

            <button
              id="mobile-nav-contact"
              onClick={() => handleNavClick('/contact')}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-colors ${
                currentPath === '/contact' ? 'bg-blue-50 text-[#0B2545]' : 'text-slate-800 hover:bg-slate-50'
              }`}
            >
              Contact Us
            </button>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <button
              id="mobile-btn-plan-trip-full"
              onClick={() => {
                setMobileMenuOpen(false);
                openBookingModal();
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold py-3 px-4 rounded-xl shadow-md"
            >
              <Calendar className="w-5 h-5" />
              <span>Book / Send Tour Enquiry</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
