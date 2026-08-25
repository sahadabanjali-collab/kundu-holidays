import React, { useState } from 'react';
import { ContactFormData } from '../../types';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MessageSquare,
  Globe,
  Navigation
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <div id="contact-us-page" className="min-h-screen bg-slate-50 pb-24">
      {/* Hero Header with Contact Related Background Image */}
      <section className="relative text-white py-16 sm:py-24 overflow-hidden">
        {/* Contact Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2070&q=80"
            alt="Kundu Holidays Travel Concierge and Trip Consultation Desk"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {/* Neutral dark scrim overlay for crisp text contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/80 backdrop-blur-[1px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-amber-300 text-xs font-bold uppercase tracking-wider shadow-sm">
            <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
            <span>We are here to help</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white drop-shadow-md">
            Contact Kundu Holidays & Events
          </h1>
          <p className="text-base sm:text-lg text-slate-100 max-w-2xl mx-auto font-medium drop-shadow-sm">
            Get in touch with our tour specialists for custom vacation quotes, pilgrimage arrangements, hotel bookings, or event inquiries.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-200/90">
            <div className="mb-8 border-b border-slate-100 pb-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider mb-2 border border-amber-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Send Us A Message</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
                Plan Your Next Holiday With Us
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Fill out the form below and our customer support team will get back to you promptly.
              </p>
            </div>

            {isSubmitted ? (
              <div className="text-center py-10 px-4 space-y-4 animate-in fade-in zoom-in-95 duration-200">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong className="text-slate-800">{formData.fullName}</strong>. We have received your query regarding &quot;{formData.subject}&quot;. Our travel team will respond to you soon.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      fullName: '',
                      email: '',
                      phone: '',
                      subject: '',
                      message: '',
                    });
                  }}
                  className="mt-4 inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#081c33] text-white font-bold text-sm px-6 py-2.5 rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-fullname"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-fullname"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Your full name"
                      className={`w-full px-4 py-2.5 bg-slate-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                        errors.fullName ? 'border-red-500' : 'border-slate-300'
                      }`}
                      required
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className={`w-full px-4 py-2.5 bg-slate-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                        errors.phone ? 'border-red-500' : 'border-slate-300'
                      }`}
                      required
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your.email@example.com"
                    className={`w-full px-4 py-2.5 bg-slate-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                      errors.email ? 'border-red-500' : 'border-slate-300'
                    }`}
                    required
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>

                {/* Destination Dropdown */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Destination <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="contact-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={`w-full px-4 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer ${
                        errors.subject ? 'border-red-500' : 'border-slate-300'
                      }`}
                      required
                    >
                      <option value="">-- Select Destination --</option>

                      <optgroup label="Domestic">
                        <option value="Sundarban">Sundarban</option>
                        <option value="Chardham">Chardham</option>
                        <option value="Kerala">Kerala</option>
                        <option value="Rajasthan">Rajasthan</option>
                        <option value="Himachal Pradesh">Himachal Pradesh</option>
                      </optgroup>

                      <optgroup label="International">
                        <option value="Nepal">Nepal</option>
                      </optgroup>
                    </select>
                  </div>
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your travel queries, group size, or questions..."
                    className={`w-full px-4 py-2.5 bg-slate-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none ${
                      errors.message ? 'border-red-500' : 'border-slate-300'
                    }`}
                    required
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-lg transition-all cursor-pointer disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Contact Info Placeholders & Map */}
          <div className="lg:col-span-5 space-y-6">
            {/* Contact Details Cards */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/90 space-y-6">
              <h3 className="text-xl font-extrabold text-[#0B2545] border-b border-slate-100 pb-3">
                Official Contact Information
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/60">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Registered Office & Branches
                    </div>
                    <div className="font-bold text-slate-800">
                      2.no Niranjanpally, Kolkata, PIN-700136
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      P.O. Rajarhat Gopalpur, P.S. Narayanpur
                    </div>
                    <div className="text-xs font-semibold text-amber-700 mt-1">
                      Branches: Laketown (Kolkata) | Begumpur (Hooghly)
                    </div>
                  </div>
                </div>

                {/* WhatsApp Direct Chat Card */}
                <a
                  id="contact-whatsapp-link"
                  href="https://wa.me/919051177785?text=Hello%20Kundu%20Holidays%2C%20I%20would%20like%20to%20inquire%20about%20tour%20packages%20and%20itineraries."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-emerald-50/80 hover:bg-emerald-100/90 border border-emerald-200 transition-all duration-200 group cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0">
                    <WhatsAppIcon className="w-10 h-10 transition-transform group-hover:scale-110" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                        Instant WhatsApp Chat
                      </div>
                      <span className="text-[11px] font-bold text-emerald-700 bg-white/90 px-2 py-0.5 rounded-full border border-emerald-200">
                        Fast Response
                      </span>
                    </div>
                    <div className="font-extrabold text-emerald-950 text-base mt-0.5">
                      +91 9051177785
                    </div>
                    <div className="text-xs text-emerald-700 mt-0.5 font-medium">
                      Click to chat directly with our tour specialists on WhatsApp
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/60">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Phone / Mobile Helpline
                    </div>
                    <div className="font-bold text-slate-800">
                      <a href="tel:9051177785" className="hover:text-amber-600">9051177785 (Subhojit)</a>
                      <br />
                      <a href="tel:9836137742" className="hover:text-amber-600">9836137742 (Ashim)</a>
                      <br />
                      <a href="tel:7001198306" className="hover:text-amber-600">7001198306 (Samrat)</a>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Available for bookings & tour enquiries
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/60">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Email Address
                    </div>
                    <div className="font-bold text-slate-800">
                      <a href="mailto:kunduholidays.events@gmail.com" className="hover:text-amber-600">
                        kunduholidays.events@gmail.com
                      </a>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Send us your tour requirements anytime
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/60">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Working Hours
                    </div>
                    <div className="font-bold text-slate-800">
                      Monday – Saturday: 9:30 AM – 7:30 PM
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Sunday: Available on prior appointment
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Location Placeholder Area */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/90 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-amber-500" />
                  Office Location Map (Placeholder)
                </h4>
                <span className="text-xs text-slate-400">Configurable</span>
              </div>

              <div className="w-full h-56 rounded-2xl bg-slate-100 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-center p-6 space-y-2 relative overflow-hidden">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center shadow-inner">
                  <MapPin className="w-6 h-6 animate-bounce" />
                </div>
                <div className="text-sm font-bold text-slate-800">
                  Interactive Google Map Area
                </div>
                <p className="text-xs text-slate-500 max-w-xs">
                  This map area can be connected to the exact office address coordinates once finalized.
                </p>
                <div className="px-3 py-1 bg-white rounded-full border border-slate-200 text-[11px] font-semibold text-slate-600 shadow-sm">
                  Lat/Long Location Embed Ready
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
