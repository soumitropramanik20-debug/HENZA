
import React, { useState } from 'react';

interface ContactModalProps {
  artistName: string;
  onClose: () => void;
  onSend: (message: string) => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ artistName, onClose, onSend }) => {
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSending(true);
    // Simulate API call
    setTimeout(() => {
      onSend(message);
      setIsSending(false);
      setIsSuccess(true);
      // Wait a bit before closing on success
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[160] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl border border-emerald-50">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-emerald-950 font-serif">Message {artistName}</h3>
            <button onClick={onClose} className="text-emerald-900 hover:bg-emerald-50 w-8 h-8 rounded-full flex items-center justify-center transition-colors">
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>
          </div>

          {isSuccess ? (
            <div className="py-12 text-center animate-in zoom-in duration-300">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl mb-6 shadow-inner">
                <i className="fa-solid fa-paper-plane"></i>
              </div>
              <h4 className="text-xl font-bold text-emerald-950 mb-2">Message Sent!</h4>
              <p className="text-emerald-700">The artist will get back to you soon via notification.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[10px] font-bold text-emerald-800 uppercase tracking-widest mb-2 px-1">Your Message</label>
                <textarea
                  required
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Hi ${artistName}, I'm interested in your bridal designs for an event in October. Could you share more details about your availability?`}
                  className="w-full border border-emerald-200 rounded-2xl px-5 py-4 outline-none focus:border-emerald-500 transition-all resize-none text-emerald-900 placeholder:text-emerald-200"
                ></textarea>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={isSending || !message.trim()}
                  className="w-full bg-emerald-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-emerald-800 transition-all shadow-lg shadow-emerald-900/20 disabled:opacity-50"
                >
                  {isSending ? (
                    <i className="fa-solid fa-circle-notch fa-spin text-xl"></i>
                  ) : (
                    <>
                      <i className="fa-solid fa-paper-plane"></i>
                      <span>Send Message</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full text-emerald-900 font-bold py-3 rounded-2xl hover:bg-emerald-50 transition-all"
                >
                  Cancel
                </button>
              </div>
              <p className="text-[10px] text-center text-emerald-400 font-medium">
                Our artists usually reply within 2-4 hours.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
