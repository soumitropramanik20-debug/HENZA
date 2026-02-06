
import React, { useState } from 'react';
import { HennaDesign } from '../types';

interface BookingModalProps {
  design: HennaDesign | null;
  onClose: () => void;
  onConfirm: (date: string) => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ design, onClose, onConfirm }) => {
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);

  if (!design) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onConfirm(date);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
        <div className="flex h-full flex-col md:flex-row">
          <div className="w-full md:w-1/2 h-48 md:h-auto overflow-hidden">
            <img src={design.imageUrl} className="w-full h-full object-cover" alt={design.title} />
          </div>
          <div className="w-full md:w-1/2 p-6 flex flex-col">
            <button onClick={onClose} className="self-end text-emerald-900 hover:bg-emerald-50 p-1 rounded-full mb-4">
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
            <h2 className="text-2xl font-bold text-emerald-950 mb-2">{design.title}</h2>
            <p className="text-sm text-emerald-700 mb-1">Artist: {design.artistName}</p>
            <div className="text-xl font-bold text-emerald-900 mb-6">₹{design.mrp}</div>
            
            <form onSubmit={handleSubmit} className="flex-grow space-y-4">
              <div>
                <label className="block text-xs font-bold text-emerald-900 uppercase mb-1">Select Date</label>
                <input 
                  type="date" 
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border border-emerald-200 rounded-lg px-3 py-2 outline-none focus:border-emerald-600 transition-colors"
                />
              </div>
              <p className="text-xs text-emerald-600 italic">
                * Our artist will contact you within 2 hours to confirm your location and timing.
              </p>
              <button 
                type="submit"
                disabled={loading || !date}
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-xl transition-all disabled:opacity-50 mt-auto shadow-lg"
              >
                {loading ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : 'Confirm Booking'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
