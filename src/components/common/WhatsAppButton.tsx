import React, { useState } from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';

export const WhatsAppButton: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const phoneNumber = '9051177785';
  const whatsappUrl = `https://wa.me/91${phoneNumber}?text=Hello%20Kundu%20Holidays%2C%20I%20would%20like%20to%20inquire%20about%20tour%20packages%20and%20itineraries.`;

  return (
    <div
      id="whatsapp-floating-widget"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 select-none"
    >
      {/* Tooltip on hover */}
      <div
        className={`hidden sm:flex items-center gap-2 bg-[#0B2545] text-white text-xs font-semibold px-4 py-2 rounded-full shadow-2xl border border-slate-700/70 transition-all duration-300 pointer-events-none ${
          isHovered
            ? 'opacity-100 translate-x-0'
            : 'opacity-0 translate-x-3 pointer-events-none'
        }`}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse" />
        <span>Chat on WhatsApp: +91 {phoneNumber}</span>
      </div>

      {/* WhatsApp Floating Button with Original Logo */}
      <a
        id="whatsapp-direct-link"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={`Chat on WhatsApp with Kundu Holidays at +91 ${phoneNumber}`}
        className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 cursor-pointer drop-shadow-[0_8px_20px_rgba(37,211,102,0.45)]"
      >
        {/* Ambient pulse ring */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/35 animate-ping opacity-75 -z-10 group-hover:opacity-100" />

        {/* WhatsApp Original Logo */}
        <WhatsAppIcon className="w-full h-full filter drop-shadow-md transition-transform duration-300 group-hover:scale-105" />
      </a>
    </div>
  );
};

