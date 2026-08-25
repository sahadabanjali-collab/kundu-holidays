import React, { useState, useEffect } from 'react';
import { BookingFormData } from '../../types';
import {
  Calendar,
  Users,
  User,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  Clock
} from 'lucide-react';

interface BookingFormProps {
  initialDestination?: string;
  isModal?: boolean;
  onSuccess?: () => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  initialDestination = '',
  isModal = false,
  onSuccess,
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    email: '',
    phone: '',
    travelersCount: 2,
    preferredDate: '',
    returnDate: '',
    destination: initialDestination || '',
    adultsCount: 2,
    childrenCount: 0,
    tourType: 'Standard Tour Package',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (initialDestination) {
      setFormData((prev) => ({ ...prev, destination: initialDestination }));
    }
  }, [initialDestination]);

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
      newErrors.phone = 'Phone Number is required';
    } else if (formData.phone.replace(/\D/g, '').length < 8) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.destination.trim()) {
      newErrors.destination = 'Destination is required';
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate = 'Preferred Travel Date is required';
    }

    if (formData.returnDate && formData.preferredDate) {
      if (new Date(formData.returnDate) < new Date(formData.preferredDate)) {
        newErrors.returnDate = 'Return Date must be on or after travel date';
      }
    }

    if (!formData.adultsCount || Number(formData.adultsCount) < 1) {
      newErrors.adultsCount = 'At least 1 adult traveler is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSuccess) {
        onSuccess();
      }
    }, 800);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      travelersCount: 2,
      preferredDate: '',
      returnDate: '',
      destination: initialDestination || '',
      adultsCount: 2,
      childrenCount: 0,
      tourType: 'Standard Tour Package',
      message: '',
    });
    setErrors({});
  };

  return (
    <div
      id="booking-enquiry-form-container"
      className={`bg-white rounded-3xl ${
        isModal ? 'p-6 sm:p-8' : 'p-6 sm:p-10 shadow-xl border border-slate-200/80'
      }`}
    >
      {!isModal && (
        <div className="mb-8 border-b border-slate-100 pb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider mb-2 border border-amber-200/60">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Fast Response & Custom Planning
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] tracking-tight">
            Book / Enquire for {formData.destination || 'Your Tour'}
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Fill in your preferred travel dates and traveler details. Our tour specialist will get back to you with custom quotes.
          </p>
        </div>
      )}

      {isSubmitted ? (
        <div
          id="booking-success-message"
          className="text-center py-10 px-4 space-y-4 animate-in fade-in zoom-in-95 duration-200"
        >
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h4 className="text-2xl font-bold text-slate-900">
            Enquiry Submitted Successfully!
          </h4>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Thank you, <strong className="text-slate-800">{formData.fullName}</strong>. We have received your booking request for{' '}
            <strong className="text-[#0B2545]">{formData.destination}</strong>. Our travel consultant at Kundu Holidays & Events will contact you shortly.
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-slate-600 max-w-md mx-auto text-left space-y-1.5">
            <div><strong>Destination:</strong> {formData.destination}</div>
            <div><strong>Travel Date:</strong> {formData.preferredDate} {formData.returnDate ? `to ${formData.returnDate}` : ''}</div>
            <div><strong>Travelers:</strong> {formData.adultsCount} Adults, {formData.childrenCount || 0} Children</div>
            <div><strong>Package:</strong> {formData.tourType}</div>
          </div>
          <button
            onClick={handleReset}
            className="mt-4 inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#081c33] text-white font-bold text-sm px-6 py-2.5 rounded-xl shadow-md transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Destination Field (Pre-filled & highlighted) */}
          <div>
            <label
              htmlFor="booking-destination"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Destination <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-amber-500">
                <MapPin className="w-4 h-4" />
              </div>
              <input
                id="booking-destination"
                type="text"
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                placeholder="e.g. Kerala, Sundarban, Nepal..."
                className={`w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-xl text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all ${
                  errors.destination ? 'border-red-500' : 'border-slate-300'
                }`}
                required
              />
            </div>
            {errors.destination && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.destination}
              </p>
            )}
          </div>

          {/* Full Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-fullname"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="booking-fullname"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Enter your full name"
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all ${
                    errors.fullName ? 'border-red-500' : 'border-slate-300'
                  }`}
                  required
                />
              </div>
              {errors.fullName && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-phone"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Phone / Mobile Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  id="booking-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. +91 98765 43210"
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all ${
                    errors.phone ? 'border-red-500' : 'border-slate-300'
                  }`}
                  required
                />
              </div>
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.phone}
                </p>
              )}
            </div>
          </div>

          {/* Email Address */}
          <div>
            <label
              htmlFor="booking-email"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Email Address <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                id="booking-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your.email@example.com"
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all ${
                  errors.email ? 'border-red-500' : 'border-slate-300'
                }`}
                required
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.email}
              </p>
            )}
          </div>

          {/* Travel Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-preferred-date"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Preferred Travel Date <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Calendar className="w-4 h-4" />
                </div>
                <input
                  id="booking-preferred-date"
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all ${
                    errors.preferredDate ? 'border-red-500' : 'border-slate-300'
                  }`}
                  required
                />
              </div>
              {errors.preferredDate && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.preferredDate}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-return-date"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Return Date (Optional)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Calendar className="w-4 h-4" />
                </div>
                <input
                  id="booking-return-date"
                  type="date"
                  value={formData.returnDate}
                  onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all ${
                    errors.returnDate ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
              </div>
              {errors.returnDate && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.returnDate}
                </p>
              )}
            </div>
          </div>

          {/* Adults & Children Count & Package Type */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="booking-adults-count"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Adults (12+ yrs) <span className="text-red-500">*</span>
              </label>
              <input
                id="booking-adults-count"
                type="number"
                min="1"
                max="50"
                value={formData.adultsCount}
                onChange={(e) => setFormData({ ...formData, adultsCount: Number(e.target.value) || '' })}
                className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  errors.adultsCount ? 'border-red-500' : 'border-slate-300'
                }`}
                required
              />
              {errors.adultsCount && (
                <p className="mt-1 text-xs text-red-600">{errors.adultsCount}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-children-count"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Children (0-11 yrs)
              </label>
              <input
                id="booking-children-count"
                type="number"
                min="0"
                max="30"
                value={formData.childrenCount}
                onChange={(e) => setFormData({ ...formData, childrenCount: Number(e.target.value) || 0 })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label
                htmlFor="booking-tour-type"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Preferred Tour Type
              </label>
              <select
                id="booking-tour-type"
                value={formData.tourType}
                onChange={(e) => setFormData({ ...formData, tourType: e.target.value })}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="Standard Tour Package">Standard Tour Package</option>
                <option value="Deluxe Tour Package">Deluxe Tour Package</option>
                <option value="Premium / Luxury Tour">Premium / Luxury Tour</option>
                <option value="Customized Private Tour">Customized Private Tour</option>
                <option value="Group / Pilgrimage Tour">Group / Pilgrimage Tour</option>
              </select>
            </div>
          </div>

          {/* Message / Special Requirements */}
          <div>
            <label
              htmlFor="booking-message"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Message / Special Requirements (Optional)
            </label>
            <textarea
              id="booking-message"
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about your hotel preferences, dietary needs, or custom itinerary requests..."
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all resize-none"
            />
          </div>

          {/* Trust Guarantees */}
          <div className="flex items-center justify-between text-xs text-slate-500 pt-1 pb-1">
            <span className="flex items-center gap-1 text-slate-600">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              100% Privacy Guaranteed
            </span>
            <span className="flex items-center gap-1 text-slate-600">
              <Clock className="w-4 h-4 text-amber-600" />
              Prompt Response
            </span>
          </div>

          {/* Submit Enquiry Button */}
          <button
            id="booking-submit-enquiry-btn"
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer disabled:opacity-75 text-base"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Processing Enquiry...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Booking Enquiry</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
