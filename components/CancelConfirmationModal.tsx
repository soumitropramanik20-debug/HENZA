
import React from 'react';
import { Booking } from '../types';

interface CancelConfirmationModalProps {
  booking: Booking | null;
  onClose: () => void;
  onConfirm: (bookingId: string) => void;
}

const CancelConfirmationModal: React.FC<CancelConfirmationModalProps> = ({ booking, onClose, onConfirm }) => {
  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-[2rem] w-full max-md max-w-md overflow-hidden shadow-2xl border border-emerald-50 p-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto text-2xl mb-4">
            <i className="fa-solid fa-triangle-exclamation"></i>
          </div>
          <h3 className="text-2xl font-bold text-emerald-950 mb-2 font-serif">Confirm Cancellation?</h3>
          
          <div className="bg-rose-50 p-4 rounded-2xl mb-6 border border-rose-100">
            <p className="text-rose-800 text-sm font-bold mb-2">IMPORTANT NOTICE:</p>
            <p className="text-rose-700 text-xs leading-relaxed">
              As per our policy, cancellation for <span className="font-black">"{booking.designTitle}"</span> is restricted. 
              <br/><br/>
              <span className="text-rose-900 font-black uppercase">You will be required to pay a cancellation charge</span> which will be deducted from your refund amount.
            </p>
          </div>
          
          <div className="flex flex-col gap-3">
            <button 
              onClick={() => onConfirm(booking.id)}
              className="w-full bg-rose-600 text-white font-bold py-4 rounded-2xl hover:bg-rose-700 transition-all shadow-lg shadow-rose-600/20 active:scale-95"
            >
              I Accept & Cancel Booking
            </button>
            <button 
              onClick={onClose}
              className="w-full bg-emerald-50 text-emerald-900 font-bold py-3 rounded-2xl hover:bg-emerald-100 transition-all"
            >
              No, Keep My Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CancelConfirmationModal;
