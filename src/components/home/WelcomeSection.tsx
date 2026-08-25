import React from 'react';
import { useRouter } from '../../context/RouterContext';
import { ShieldCheck, Compass, Users, Award, CheckCircle, ArrowRight } from 'lucide-react';

export const WelcomeSection: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <section id="welcome-section" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Text Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#0B2545] text-xs font-bold uppercase tracking-wider border border-blue-200">
              <Compass className="w-3.5 h-3.5 text-amber-500" />
              <span>Welcome to Kundu Holidays & Events</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545] tracking-tight leading-tight">
              Crafting Memorable Journeys Across India & Beyond
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              At <strong>Kundu Holidays & Events — Tour & Travel Company</strong>, we believe every trip is a celebration of life and culture. We specialize in providing comprehensive travel management, well-arranged domestic tours across iconic Indian destinations, and scenic international getaways.
            </p>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
              Whether you are planning a spiritual pilgrimage to Chardham, exploring the wildlife and waterways of Sundarban, cruising the emerald backwaters of Kerala, experiencing royal Rajasthan, venturing into snowy Himachal Pradesh, or admiring the Himalayan heritage of Nepal — our team is dedicated to delivering seamless travel experiences.
            </p>

            {/* Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">
                  Customized Domestic & International Packages
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">
                  Reliable Transport & Comfortable Stays
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">
                  Pilgrimage, Family & Group Specialists
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">
                  Dedicated Customer Assistance
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <button
                id="welcome-btn-learn-more"
                onClick={() => navigate('/about')}
                className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#081b33] text-white font-bold px-6 py-3 rounded-xl shadow-md transition-colors cursor-pointer text-sm"
              >
                <span>Read More About Us</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </button>
            </div>
          </div>

          {/* Feature Highlights Right Column */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">
                Trusted Experience
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Dedicated travel consultants offering transparent advice and dependable logistics.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 flex items-center justify-center font-bold">
                <Compass className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">
                Curated Routes
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Carefully mapped routes covering cultural wonders, scenic nature, and spiritual landmarks.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">
                Personalized Care
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Flexible tour plans customized to family, senior citizen, and group traveler requirements.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-5 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center font-bold">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">
                Tour & Event Services
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Full-spectrum event coordination, group retreats, and bespoke holiday planning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
