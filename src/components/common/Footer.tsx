import React from 'react';
import { useRouter } from '../../context/RouterContext';
import { Logo } from './Logo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { DOMESTIC_DESTINATIONS, INTERNATIONAL_DESTINATIONS } from '../../data/destinations';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Globe,
  Compass,
  ArrowRight,
  ShieldCheck,
  Award,
  HeartHandshake
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigate, openBookingModal } = useRouter();

  return (
    <footer id="main-footer" className="bg-[#0B2545] text-slate-200 pt-16 pb-8 border-t-4 border-amber-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-blue-900/60">
          {/* Column 1: Brand & Logo */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white/95 p-3 rounded-2xl inline-block shadow-md">
              <Logo
                variant="footer"
                onClick={() => navigate('/')}
              />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed pr-4">
              Kundu Holidays & Events is your trusted travel partner for tailor-made domestic tours across India and memorable international journeys. We specialize in pilgrimage circuits, family holidays, cultural tours, and customized travel experiences.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-900/80 border border-blue-700/60 text-xs text-amber-300 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                Trusted Travel Partner
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-900/80 border border-blue-700/60 text-xs text-sky-300 font-medium">
                <Award className="w-3.5 h-3.5 text-sky-400" />
                Custom Itineraries
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide border-b border-amber-500/40 pb-2 inline-block">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => navigate('/')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/about')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/destinations')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                  All Destinations
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/gallery')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                  Travel Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/contact')}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => openBookingModal()}
                  className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                  Send Tour Enquiry
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Destinations */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide border-b border-amber-500/40 pb-2 inline-block">
              Top Destinations
            </h4>
            <div className="space-y-3">
              <div>
                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1.5">
                  Domestic
                </div>
                <ul className="space-y-1.5 text-sm">
                  {DOMESTIC_DESTINATIONS.map((d) => (
                    <li key={d.id}>
                      <button
                        onClick={() => navigate(`/destinations/${d.slug}`)}
                        className="hover:text-amber-300 transition-colors text-xs text-slate-300 flex items-center gap-1 cursor-pointer"
                      >
                        • {d.name} Tour
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-1.5">
                  International
                </div>
                <ul className="space-y-1.5 text-sm">
                  {INTERNATIONAL_DESTINATIONS.map((d) => (
                    <li key={d.id}>
                      <button
                        onClick={() => navigate(`/destinations/${d.slug}`)}
                        className="hover:text-sky-300 transition-colors text-xs text-slate-300 flex items-center gap-1 cursor-pointer"
                      >
                        • {d.name} Tour
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Column 4: Contact Info */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide border-b border-amber-500/40 pb-2 inline-block">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Reg. Office:</strong>
                  <br />
                  2.no Niranjanpally, Kolkata, P.O. Rajarhat Gopalpur, P.S. Narayanpur, PIN-700136
                  <br />
                  <strong>Branches:</strong> Laketown (Kolkata) | Begumpur (Hooghly)
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <a
                  href="https://wa.me/919051177785?text=Hello%20Kundu%20Holidays%2C%20I%20would%20like%20to%20inquire%20about%20tour%20packages."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-[#25D366] hover:text-emerald-300 transition-colors"
                >
                  <WhatsAppIcon className="w-4.5 h-4.5 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>WhatsApp Direct:</strong>
                    <div className="font-bold text-white">9051177785 (Subhojit)</div>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <strong>Helpline Numbers:</strong>
                  <div className="text-slate-300">
                    <a href="tel:9051177785" className="hover:text-amber-300">9051177785 (Subhojit)</a>
                    <br />
                    <a href="tel:9836137742" className="hover:text-amber-300">9836137742 (Ashim)</a>
                    <br />
                    <a href="tel:7001198306" className="hover:text-amber-300">7001198306 (Samrat)</a>
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <strong>Official Email:</strong>
                  <div>
                    <a href="mailto:kunduholidays.events@gmail.com" className="text-slate-300 hover:text-amber-300 break-all">
                      kunduholidays.events@gmail.com
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <div>
                  <strong>Hours:</strong>
                  <div className="text-slate-300">Mon - Sat: 9:30 AM - 8:00 PM</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Copyright & Legal placeholders */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div>
            © {new Date().getFullYear()} Kundu Holidays & Events — Tour & Travel Company. All rights reserved.
          </div>
          <div className="flex items-center space-x-6">
            <span className="hover:text-slate-200 cursor-pointer transition-colors">
              Privacy Policy (Placeholder)
            </span>
            <span className="text-slate-600">•</span>
            <span className="hover:text-slate-200 cursor-pointer transition-colors">
              Terms & Conditions (Placeholder)
            </span>
            <span className="text-slate-600">•</span>
            <span className="hover:text-slate-200 cursor-pointer transition-colors">
              Travel Disclaimer
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
