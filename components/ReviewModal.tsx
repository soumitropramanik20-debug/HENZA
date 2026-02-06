
import React, { useState } from 'react';

interface ReviewModalProps {
  artistName: string;
  onClose: () => void;
  onSubmit: (rating: number, comment: string) => void;
}

const ReviewModal: React.FC<ReviewModalProps> = ({ artistName, onClose, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    setSubmitting(true);
    // Simulate API lag
    setTimeout(() => {
      onSubmit(rating, comment);
      setSubmitting(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[170] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl border border-emerald-50">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-emerald-950 font-serif">Rate {artistName}</h3>
            <button onClick={onClose} className="text-emerald-900 hover:bg-emerald-50 w-8 h-8 rounded-full flex items-center justify-center transition-colors">
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col items-center gap-4 py-4">
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                    className="text-4xl transition-transform hover:scale-125 focus:outline-none"
                  >
                    <i className={`${
                      star <= (hover || rating) ? 'fa-solid text-emerald-400' : 'fa-regular text-emerald-100'
                    } fa-star`}></i>
                  </button>
                ))}
              </div>
              <p className="text-sm font-bold text-emerald-800 uppercase tracking-widest">
                {rating === 5 ? 'Exceptional!' : rating === 4 ? 'Very Good' : rating === 3 ? 'Good' : rating === 2 ? 'Fair' : rating === 1 ? 'Poor' : 'Tap to rate'}
              </p>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-emerald-800 uppercase tracking-widest mb-2 px-1">Your Experience</label>
              <textarea
                required
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience with the patterns, hygiene, and artist's professionalism..."
                className="w-full border border-emerald-200 rounded-2xl px-5 py-4 outline-none focus:border-emerald-500 transition-all resize-none text-emerald-900 placeholder:text-emerald-200 text-sm"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={rating === 0 || submitting}
              className="w-full bg-emerald-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-emerald-800 transition-all shadow-lg shadow-emerald-900/20 disabled:opacity-50"
            >
              {submitting ? (
                <i className="fa-solid fa-circle-notch fa-spin text-xl"></i>
              ) : (
                <>
                  <i className="fa-solid fa-star"></i>
                  <span>Submit Review</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;
