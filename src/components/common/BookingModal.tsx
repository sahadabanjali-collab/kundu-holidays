import React from 'react';
import { useRouter } from '../../context/RouterContext';
import { BookingForm } from '../destinations/BookingForm';
import { X, Sparkles } from 'lucide-react';

export const BookingModal: React.FC = () => {
  const { bookingModalOpen, closeBookingModal, prefilledDestination } = useRouter();

  if (!bookingModalOpen) return null;

  return (
    <div
      id="global-booking-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeBookingModal();
      }}
    >
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden my-8 animate-in zoom-in-95 duration-200 border border-slate-200">
        {/* Modal Header Bar */}
        <div className="bg-[#0B2545] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-lg font-bold text-white">
                Book / Tour Enquiry
              </h3>
              <p className="text-xs text-slate-300">
                Kundu Holidays & Events — Tour & Travel Company
              </p>
            </div>
          </div>
          <button
            id="close-booking-modal-btn"
            onClick={closeBookingModal}
            className="text-slate-300 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="max-h-[80vh] overflow-y-auto">
          <BookingForm
            initialDestination={prefilledDestination}
            isModal={true}
            onSuccess={() => {
              // keep open with success state
            }}
          />
        </div>
      </div>
    </div>
  );
};
