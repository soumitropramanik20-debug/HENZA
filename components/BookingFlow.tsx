
import React, { useState } from 'react';
import { HennaDesign, Booking, ArtistProfile } from '../types';
import { TIME_SLOTS } from '../constants';

interface BookingFlowProps {
  design: HennaDesign | null;
  onClose: () => void;
  onComplete: (bookingDetails: Partial<Booking>) => void;
  artist?: ArtistProfile;
}

type Step = 'schedule' | 'details' | 'payment' | 'processing' | 'success';
type PaymentMethod = 'upi' | 'card';

const BookingFlow: React.FC<BookingFlowProps> = ({ design, onClose, onComplete, artist }) => {
  const [step, setStep] = useState<Step>('schedule');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');

  // Payment Form States
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [upiId, setUpiId] = useState('');

  if (!design) return null;

  const handleNext = () => {
    if (step === 'schedule') setStep('details');
    else if (step === 'details') setStep('payment');
  };

  const isPaymentValid = () => {
    if (paymentMethod === 'card') {
      return cardNumber.length >= 16 && expiry.includes('/') && cvv.length >= 3 && cardName.length > 2;
    }
    return upiId.includes('@') && upiId.length > 5;
  };

  const handlePayment = () => {
    if (!isPaymentValid()) return;
    
    setLoading(true);
    setStep('processing');
    
    setTimeout(() => {
      onComplete({
        date,
        timeSlot,
        address,
        totalPrice: design.mrp,
        paymentStatus: 'paid'
      });
      setStep('success');
      setLoading(false);
    }, 3000);
  };

  const artistSlots = artist?.availableSlots || TIME_SLOTS;

  const renderStep = () => {
    switch (step) {
      case 'schedule':
        return (
          <div className="space-y-10">
            <h3 className="text-3xl font-serif italic text-[#06241c] text-center md:text-left">Schedule Your Session</h3>
            <div className="space-y-8">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#34d399] mb-3">Select Date</label>
                <div className="relative border-2 border-[#34d399] p-4 bg-white shadow-sm hover:border-[#059669] transition-all">
                  <input 
                    type="date" 
                    value={date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-transparent text-[#06241c] font-bold text-base outline-none cursor-pointer appearance-none relative z-10"
                    style={{ colorScheme: 'light' }}
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#34d399] pointer-events-none">
                    <i className="fa-regular fa-calendar-days text-xl"></i>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#34d399] mb-3">
                  Artist Availability for {artist?.name}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {TIME_SLOTS.map(slot => {
                    const isAvailable = artistSlots.includes(slot);
                    return (
                      <button
                        key={slot}
                        disabled={!isAvailable}
                        onClick={() => setTimeSlot(slot)}
                        className={`py-3 text-[10px] font-black uppercase tracking-widest border transition-all ${
                          !isAvailable
                            ? 'bg-gray-50 text-gray-200 border-gray-100 cursor-not-allowed line-through'
                            : timeSlot === slot 
                              ? 'bg-[#064e3b] text-white border-[#064e3b] shadow-md' 
                              : 'bg-white text-[#064e3b]/40 border-emerald-50 hover:border-[#34d399] hover:text-[#064e3b]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                {!artist?.availableSlots && (
                  <p className="mt-4 text-[9px] text-emerald-400 font-bold uppercase tracking-widest">
                    <i className="fa-solid fa-circle-info mr-1"></i>
                    Using general business hours
                  </p>
                )}
              </div>
            </div>
            <button 
              disabled={!date || !timeSlot}
              onClick={handleNext}
              className="w-full bg-[#064e3b] text-white font-bold py-5 text-[11px] uppercase tracking-[0.3em] disabled:bg-gray-200 disabled:text-gray-400 hover:bg-[#06241c] transition-all shadow-xl"
            >
              Continue to Details
            </button>
          </div>
        );

      case 'details':
        return (
          <div className="space-y-10">
            <h3 className="text-3xl font-serif italic text-[#06241c] text-center md:text-left">Service Location</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#34d399] mb-3">Full Residential Address</label>
                <textarea 
                  placeholder="STREET, BUILDING, APARTMENT NO, LANDMARK..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full border-2 border-[#34d399] p-5 outline-none focus:border-[#059669] h-40 resize-none transition-all text-sm font-bold text-[#06241c] placeholder:text-[#34d399]/30 bg-white"
                />
              </div>
              <div className="bg-[#f0fdf4] p-5 text-[11px] text-[#059669] font-bold tracking-widest uppercase leading-relaxed border border-[#d1fae5] flex items-start gap-3">
                <i className="fa-solid fa-circle-info mt-0.5"></i>
                <span>The artist will arrive with fresh organic cones and necessary materials. Ensure a well-lit area is available.</span>
              </div>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => setStep('schedule')} 
                className="w-32 border-2 border-[#064e3b] text-[#064e3b] py-5 text-[11px] font-black uppercase tracking-widest hover:bg-emerald-50 transition-all"
              >
                Back
              </button>
              <button 
                disabled={!address}
                onClick={handleNext}
                className="flex-grow bg-[#064e3b] text-white py-5 text-[11px] font-black uppercase tracking-widest disabled:bg-gray-200 shadow-xl hover:bg-[#06241c] transition-all"
              >
                Proceed to Pay
              </button>
            </div>
          </div>
        );

      case 'payment':
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <h3 className="text-3xl font-serif italic text-[#06241c]">Checkout</h3>
            
            <div className="bg-[#f0fdf4] border border-[#d1fae5] p-6 space-y-3">
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-[#064e3b]">
                <span>Design Subtotal</span>
                <span>₹{design.mrp}</span>
              </div>
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-[#064e3b]">
                <span>Merchant Fees</span>
                <span>₹150</span>
              </div>
              <div className="border-t border-[#d1fae5] pt-3 flex justify-between items-center text-2xl font-bold">
                <span className="font-serif italic text-[#06241c]">Total</span>
                <span className="text-[#06241c] font-serif">₹{design.mrp + 150}</span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex gap-2">
                <button 
                  onClick={() => setPaymentMethod('card')} 
                  className={`flex-1 py-3 border-2 text-[10px] font-black uppercase tracking-widest transition-all ${paymentMethod === 'card' ? 'bg-[#064e3b] text-white border-[#064e3b]' : 'bg-white text-[#064e3b]/40 border-gray-100'}`}
                >
                  <i className="fa-solid fa-credit-card mr-2"></i> Card
                </button>
                <button 
                  onClick={() => setPaymentMethod('upi')} 
                  className={`flex-1 py-3 border-2 text-[10px] font-black uppercase tracking-widest transition-all ${paymentMethod === 'upi' ? 'bg-[#064e3b] text-white border-[#064e3b]' : 'bg-white text-[#064e3b]/40 border-gray-100'}`}
                >
                  <i className="fa-solid fa-mobile-screen mr-2"></i> UPI
                </button>
              </div>

              <div className="bg-white border-2 border-gray-50 p-6 space-y-4">
                {paymentMethod === 'card' ? (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                    <input 
                      type="text" 
                      placeholder="CARD NUMBER" 
                      maxLength={16}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                      className="w-full border-b border-gray-200 py-3 text-xs font-bold tracking-[0.2em] outline-none focus:border-[#34d399] transition-all" 
                    />
                    <div className="flex gap-4">
                      <input 
                        type="text" 
                        placeholder="MM / YY" 
                        maxLength={5}
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        className="w-1/2 border-b border-gray-200 py-3 text-xs font-bold tracking-[0.2em] outline-none focus:border-[#34d399] transition-all" 
                    />
                      <input 
                        type="password" 
                        placeholder="CVV" 
                        maxLength={3}
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                        className="w-1/2 border-b border-gray-200 py-3 text-xs font-bold tracking-[0.2em] outline-none focus:border-[#34d399] transition-all" 
                      />
                    </div>
                    <input 
                      type="text" 
                      placeholder="CARDHOLDER NAME" 
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value.toUpperCase())}
                      className="w-full border-b border-gray-200 py-3 text-xs font-bold tracking-[0.2em] outline-none focus:border-[#34d399] transition-all" 
                    />
                  </div>
                ) : (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="ENTER UPI ID (e.g. user@bank)" 
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value.toLowerCase())}
                        className="flex-grow border-b border-gray-200 py-3 text-xs font-bold tracking-[0.1em] outline-none focus:border-[#34d399] transition-all" 
                      />
                      <button className="text-[9px] font-black text-[#34d399] uppercase tracking-widest px-4 border border-[#34d399] hover:bg-emerald-50">Verify</button>
                    </div>
                    <p className="text-[9px] text-gray-400 italic">Example: yourname@okaxis, handle@upi</p>
                  </div>
                )}
              </div>
            </div>

            <button 
              onClick={handlePayment}
              disabled={!isPaymentValid()}
              className="w-full bg-[#064e3b] text-white font-bold py-5 text-[11px] uppercase tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-[#06241c] transition-all shadow-2xl disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none"
            >
              <i className="fa-solid fa-lock text-[10px]"></i>
              Pay ₹{design.mrp + 150}
            </button>
          </div>
        );

      case 'processing':
        return (
          <div className="text-center py-20 space-y-8 animate-in zoom-in-95 duration-500">
            <div className="relative w-24 h-24 mx-auto">
              <div className="absolute inset-0 border-4 border-[#f0fdf4] rounded-full"></div>
              <div className="absolute inset-0 border-4 border-[#064e3b] rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-[#064e3b]">
                <i className="fa-solid fa-shield-check text-2xl"></i>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-serif italic text-[#06241c]">Verifying Payment</h3>
              <p className="text-[10px] font-black text-[#34d399] uppercase tracking-[0.3em] animate-pulse">Communicating with bank servers...</p>
            </div>
            <p className="text-xs text-gray-400 max-w-xs mx-auto italic">Please do not refresh the page or press the back button.</p>
          </div>
        );

      case 'success':
        return (
          <div className="text-center py-10 space-y-8 animate-in zoom-in-95 duration-700">
            <div className="w-24 h-24 bg-[#064e3b] text-white rounded-full flex items-center justify-center mx-auto text-4xl shadow-2xl animate-bounce">
              <i className="fa-solid fa-check"></i>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl font-serif italic text-[#06241c]">Booking Confirmed</h3>
              <p className="text-[10px] font-black text-[#34d399] uppercase tracking-[0.4em]">Appointment Successfully Placed</p>
            </div>
            <div className="bg-white border border-gray-100 p-8 text-left space-y-6 shadow-sm">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <p className="text-[9px] font-black text-[#34d399] uppercase tracking-widest">Artistry Selection</p>
                    <p className="text-sm font-bold font-serif text-[#06241c]">{design.title}</p>
                  </div>
                  <div className="space-y-1 text-right">
                    <p className="text-[9px] font-black text-[#34d399] uppercase tracking-widest">Lead Artist</p>
                    <p className="text-sm font-bold font-serif text-[#06241c]">{design.artistName}</p>
                  </div>
                </div>
            </div>
            <button 
              onClick={onClose}
              className="w-full bg-[#064e3b] text-white font-bold py-6 text-[11px] uppercase tracking-[0.3em] hover:bg-[#06241c] transition-all"
            >
              Return to Gallery
            </button>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-4xl shadow-2xl flex flex-col md:flex-row relative overflow-hidden">
        {/* Left Side Branding */}
        <div className="w-full md:w-[450px] bg-[#06241c] p-10 flex flex-col justify-between min-h-[400px] transition-all duration-1000">
          <div className="space-y-2">
            <span className="text-white text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Design Identity</span>
            <h4 className="text-white text-5xl font-serif italic leading-tight">{design.title}</h4>
          </div>
          
          {step === 'success' && (
            <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur animate-in slide-in-from-bottom-4 duration-1000">
              <p className="text-[#34d399] text-[9px] font-black uppercase tracking-widest mb-1">Receipt ID</p>
              <p className="text-white font-mono text-xs">HNZ-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
            </div>
          )}

          <div className="pt-10 border-t border-white/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5">
              <i className="fa-solid fa-pen-nib text-white/60"></i>
            </div>
            <div>
              <p className="text-[9px] font-black text-white/40 uppercase tracking-widest">Lead Artist</p>
              <p className="text-sm text-white font-bold uppercase tracking-widest">{design.artistName}</p>
            </div>
          </div>
        </div>

        {/* Right Side Form Content */}
        <div className="flex-grow bg-white p-8 md:p-16 relative">
          {step !== 'processing' && (
            <button 
              onClick={onClose} 
              className="absolute top-8 right-8 text-[#34d399] hover:text-[#06241c] transition-colors"
            >
              <i className="fa-solid fa-xmark text-2xl"></i>
            </button>
          )}

          {step !== 'success' && step !== 'processing' && (
            <div className="flex gap-4 mb-14">
              {[1, 2, 3].map(i => (
                <div key={i} className={`h-1.5 transition-all duration-700 ${
                  (step === 'schedule' && i === 1) || 
                  (step === 'details' && i <= 2) || 
                  (step === 'payment' && i <= 3) ? 'w-16 bg-[#064e3b]' : 'w-10 bg-gray-100'
                }`} />
              ))}
            </div>
          )}

          <div className="h-full flex flex-col justify-center">
            {renderStep()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingFlow;
