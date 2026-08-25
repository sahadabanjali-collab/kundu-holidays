import React from 'react';
import { useRouter } from '../../context/RouterContext';
import { Sparkles, Calendar } from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

export const CtaBanner: React.FC = () => {
  const { navigate, openBookingModal } = useRouter();

  return (
    <section id="travel-cta-section" className="relative py-16 sm:py-20 bg-[#0B2545] text-white overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-600/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Plan Your Dream Vacation Today</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
          Ready to Start Your Journey?
        </h2>

        <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
          Contact our tour planning specialists to design custom holiday packages, pilgrimage tours, family trips, or corporate events.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <a
            id="cta-btn-whatsapp"
            href="https://wa.me/919051177785?text=Hello%20Kundu%20Holidays%2C%20I%20would%20like%20to%20inquire%20about%20tour%20packages%20and%20itineraries."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-extrabold px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer text-base"
          >
            <WhatsAppIcon className="w-6 h-6" />
            <span>Chat on WhatsApp (9051177785)</span>
          </a>

          <button
            id="cta-btn-enquire-now"
            onClick={() => openBookingModal()}
            className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-xl backdrop-blur-md border border-white/30 transition-all duration-200 cursor-pointer text-base"
          >
            <Calendar className="w-5 h-5 text-amber-400" />
            <span>Send Tour Enquiry</span>
          </button>
        </div>
      </div>
    </section>
  );
};
