import React from 'react';
import {
  ShieldCheck,
  Compass,
  HeartHandshake,
  Headphones,
  CalendarCheck,
  Car,
  Sparkles
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      id: 'f-1',
      icon: ShieldCheck,
      color: 'amber',
      title: 'Trusted Travel Assistance',
      description:
        'Experienced tour operators providing reliable advice, transparent booking procedures, and verified accommodation partners across India and abroad.',
    },
    {
      id: 'f-2',
      icon: Compass,
      color: 'blue',
      title: 'Personalized Tour Planning',
      description:
        'Tailored travel itineraries designed around your preferences, budget, family requirements, and group size for hassle-free vacations.',
    },
    {
      id: 'f-3',
      icon: Car,
      color: 'emerald',
      title: 'Comfortable Travel Experience',
      description:
        'Quality transportation, well-maintained vehicles, clean and sanitized stays, and experienced local guides ensuring safety and ease throughout.',
    },
    {
      id: 'f-4',
      icon: Headphones,
      color: 'indigo',
      title: 'Customer Support',
      description:
        'Dedicated helpline and tour managers ready to support you from the moment you plan until you safely return home.',
    },
  ];

  return (
    <section id="why-choose-us-section" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#0B2545] text-xs font-bold uppercase tracking-wider border border-blue-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Why Travel With Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545] tracking-tight">
            Why Choose Kundu Holidays & Events
          </h2>
          <p className="text-base text-slate-600">
            We are dedicated to providing worry-free travel, thoughtful hospitality, and memorable holiday experiences for you and your loved ones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={`feature-card-${item.id}`}
                className="bg-slate-50 border border-slate-200/90 rounded-3xl p-6 sm:p-7 hover:bg-white hover:shadow-xl hover:border-amber-400/50 transition-all duration-300 flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0B2545] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200/60 text-xs font-bold text-amber-600 flex items-center gap-1">
                  <span>Professional Service</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
