
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

interface AiDesignScoutProps {
  onClose: () => void;
}

const AiDesignScout: React.FC<AiDesignScoutProps> = ({ onClose }) => {
  const [occasion, setOccasion] = useState('');
  const [style, setStyle] = useState('Bridal');
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetSuggestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!occasion) return;

    setLoading(true);
    setSuggestion(null);
    const result = await geminiService.getDesignSuggestions(occasion, style);
    setSuggestion(result);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[180] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-[3rem] w-full max-w-xl overflow-hidden shadow-2xl border border-emerald-50 flex flex-col max-h-[85vh]">
        <div className="bg-gradient-to-r from-emerald-700 to-emerald-950 p-8 text-white relative">
          <button onClick={onClose} className="absolute right-6 top-6 text-emerald-200 hover:text-white transition-colors">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 bg-emerald-400/20 rounded-2xl flex items-center justify-center text-emerald-400 text-2xl border border-emerald-400/30">
              <i className="fa-solid fa-sparkles"></i>
            </div>
            <div>
              <h3 className="text-2xl font-bold font-serif">AI Design Scout</h3>
              <p className="text-emerald-200/70 text-sm">Personalized Henna Intelligence</p>
            </div>
          </div>
        </div>

        <div className="p-8 overflow-y-auto flex-grow custom-scrollbar space-y-8">
          {!suggestion ? (
            <form onSubmit={handleGetSuggestion} className="space-y-6">
              <p className="text-emerald-800/80 leading-relaxed italic">
                "Tell me about your event, and I'll recommend the perfect patterns and style for you."
              </p>
              
              <div>
                <label className="block text-[10px] font-bold text-emerald-800 uppercase tracking-widest mb-2 px-1">The Occasion</label>
                <input 
                  type="text" 
                  required
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  placeholder="e.g. My sister's wedding, Diwali party, Minimalist tattoo"
                  className="w-full border border-emerald-200 rounded-2xl px-5 py-4 outline-none focus:border-emerald-500 transition-all text-emerald-900 placeholder:text-emerald-200"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-emerald-800 uppercase tracking-widest mb-2 px-1">Style Preference</label>
                <select 
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full border border-emerald-200 rounded-2xl px-5 py-4 outline-none focus:border-emerald-500 transition-all text-emerald-900 bg-white"
                >
                  <option>Bridal</option>
                  <option>Arabic</option>
                  <option>Minimalist</option>
                  <option>Indian Traditional</option>
                  <option>Modern Fusion</option>
                </select>
              </div>

              <button 
                type="submit"
                disabled={loading || !occasion}
                className="w-full bg-emerald-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-emerald-800 transition-all shadow-lg shadow-emerald-900/20 disabled:opacity-50"
              >
                {loading ? <i className="fa-solid fa-circle-notch fa-spin"></i> : <i className="fa-solid fa-wand-magic-sparkles"></i>}
                {loading ? 'Consulting Gemini...' : 'Get AI Recommendation'}
              </button>
            </form>
          ) : (
            <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
              <div className="bg-emerald-50 p-6 rounded-[2rem] border border-emerald-100 relative">
                <div className="absolute -top-3 left-6 bg-emerald-800 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Gemini Recommendation</div>
                <div className="text-emerald-950 leading-relaxed whitespace-pre-wrap pt-2">
                  {suggestion}
                </div>
              </div>
              
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => setSuggestion(null)}
                  className="w-full bg-emerald-100 text-emerald-900 font-bold py-4 rounded-2xl hover:bg-emerald-200 transition-all"
                >
                  Try another occasion
                </button>
                <button 
                  onClick={onClose}
                  className="w-full text-emerald-700 font-bold py-3 rounded-2xl hover:bg-emerald-50 transition-all"
                >
                  Close Assistant
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AiDesignScout;
