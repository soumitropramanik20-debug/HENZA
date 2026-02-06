
import React, { useState, useRef } from 'react';
import { geminiService } from '../services/geminiService';
import { HennaDesign } from '../types';

interface UploadFormProps {
  onUpload: (design: Partial<HennaDesign>) => void;
  onCancel: () => void;
}

const UploadForm: React.FC<UploadFormProps> = ({ onUpload, onCancel }) => {
  const [previews, setPreviews] = useState<string[]>([]);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [mrp, setMrp] = useState<number>(0);
  const [category, setCategory] = useState<string>('Bridal');
  const [analyzing, setAnalyzing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (selectedFiles) {
      const newFiles = Array.from(selectedFiles) as File[];
      newFiles.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviews(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 20 * 1024 * 1024) { // 20MB limit for demo
        alert("Video file is too large. Please select a clip under 20MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setVideoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (index: number) => {
    setPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const removeVideo = () => {
    setVideoPreview(null);
    if (videoInputRef.current) videoInputRef.current.value = '';
  };

  const analyzeWithAI = async () => {
    if (previews.length === 0) return;
    setAnalyzing(true);
    const base64 = previews[0].split(',')[1];
    const analysis = await geminiService.analyzeDesignImage(base64);
    if (analysis) {
      setTitle(analysis.title || '');
      setDescription(analysis.description || '');
      setMrp(analysis.suggestedMRP_INR || 0);
      setCategory(analysis.style || 'Bridal');
    }
    setAnalyzing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (previews.length === 0) return;
    
    setIsSuccess(true);
    setTimeout(() => {
      onUpload({
        title,
        description,
        images: previews,
        imageUrl: previews[0],
        videoUrl: videoPreview || undefined,
        mrp,
        category: category as any,
      });
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="max-w-xl mx-auto py-20 text-center animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto text-4xl mb-8 shadow-2xl">
          <i className="fa-solid fa-check"></i>
        </div>
        <h2 className="text-4xl font-serif italic text-emerald-950 mb-4">Artistry Listed!</h2>
        <p className="text-emerald-700 font-medium mb-12">Your masterpiece with {previews.length} views {videoPreview ? 'and a showcase reel ' : ''}is now live.</p>
        <div className="bg-white p-8 rounded-[2rem] border border-emerald-50 shadow-sm text-left flex gap-6 items-center mb-10">
          <img src={previews[0]} className="w-20 h-20 rounded-xl object-cover" alt="" />
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Live on Marketplace</p>
            <p className="text-lg font-bold text-emerald-950">{title}</p>
            <p className="text-sm font-black text-emerald-700 uppercase tracking-widest">₹{mrp} • {previews.length} Images</p>
          </div>
        </div>
        <button 
          onClick={onCancel}
          className="bg-emerald-800 text-white px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] shadow-xl hover:bg-emerald-950 transition-all"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto pb-24 animate-in fade-in duration-700">
      <div className="mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-5xl font-serif italic text-emerald-950 mb-2">Create New Listing</h2>
          <p className="text-emerald-500 font-medium tracking-wide">Upload photos and a showcase video to attract more customers.</p>
        </div>
        <button 
          onClick={onCancel}
          className="text-emerald-400 font-bold uppercase tracking-widest text-xs hover:text-emerald-950 transition-all"
        >
          <i className="fa-solid fa-xmark mr-2"></i> Cancel Upload
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left Side: Media Uploads */}
        <div className="lg:col-span-5 space-y-8">
          {/* Image Upload Area */}
          <div className="space-y-4">
            <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-widest px-2">Portfolio Photos</label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`aspect-[4/5] bg-white border-4 border-dashed border-emerald-100 rounded-[3rem] flex flex-col items-center justify-center cursor-pointer hover:border-emerald-600 transition-all overflow-hidden relative group shadow-lg ${previews.length > 0 ? 'bg-emerald-50/20' : ''}`}
            >
              {previews.length > 0 ? (
                <>
                  <img src={previews[previews.length - 1]} className="w-full h-full object-cover opacity-80" alt="Last Preview" />
                  <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-3xl mb-4">
                      <i className="fa-solid fa-plus"></i>
                    </div>
                    <p className="text-sm font-black uppercase tracking-widest">Add More Photos</p>
                    <p className="text-[10px] mt-2 opacity-70">({previews.length} selected)</p>
                  </div>
                </>
              ) : (
                <div className="text-center p-12">
                  <div className="w-20 h-20 bg-emerald-50 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-3xl mb-4 border-2 border-emerald-100">
                    <i className="fa-solid fa-images"></i>
                  </div>
                  <h3 className="text-emerald-900 font-bold text-xl font-serif italic mb-2">Drop Photos</h3>
                  <p className="text-emerald-400 text-[10px] uppercase tracking-widest font-black">PNG or JPEG</p>
                </div>
              )}
              <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" multiple />
            </div>
            
            {previews.length > 0 && (
              <div className="flex gap-3 overflow-x-auto py-2 no-scrollbar">
                {previews.map((p, idx) => (
                  <div key={idx} className="relative flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden group border-2 border-white shadow-md">
                    <img src={p} className="w-full h-full object-cover" alt="" />
                    <button 
                      onClick={(e) => { e.stopPropagation(); removeImage(idx); }}
                      className="absolute top-1 right-1 w-5 h-5 bg-rose-500 text-white rounded-full flex items-center justify-center text-[8px] opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                    >
                      <i className="fa-solid fa-x"></i>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Video Upload Area */}
          <div className="space-y-4">
            <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-widest px-2">Showcase Reel (Optional)</label>
            <div 
              onClick={() => videoInputRef.current?.click()}
              className={`aspect-video bg-emerald-950 border-4 border-dashed border-emerald-800/50 rounded-3xl flex flex-col items-center justify-center cursor-pointer hover:border-emerald-500 transition-all overflow-hidden relative group shadow-lg`}
            >
              {videoPreview ? (
                <>
                  <video src={videoPreview} className="w-full h-full object-cover" muted loop autoPlay playsInline />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={(e) => { e.stopPropagation(); removeVideo(); }}
                      className="w-12 h-12 bg-rose-600 text-white rounded-full flex items-center justify-center text-xl shadow-xl transition-transform hover:scale-110"
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                  <div className="absolute top-4 left-4 bg-emerald-500 text-white text-[8px] font-black uppercase px-2 py-1 rounded shadow-lg">Live Preview</div>
                </>
              ) : (
                <div className="text-center p-8">
                  <div className="w-16 h-16 bg-white/5 text-emerald-500 rounded-full flex items-center justify-center mx-auto text-2xl mb-4 border border-white/10">
                    <i className="fa-solid fa-clapperboard"></i>
                  </div>
                  <h3 className="text-white font-bold text-lg font-serif italic mb-1">Add a Reel</h3>
                  <p className="text-emerald-500/60 text-[8px] uppercase tracking-widest font-black">MP4 format recommended</p>
                </div>
              )}
              <input type="file" ref={videoInputRef} onChange={handleVideoChange} className="hidden" accept="video/mp4,video/x-m4v,video/*" />
            </div>
          </div>
          
          {previews.length > 0 && (
            <button 
              onClick={analyzeWithAI}
              disabled={analyzing}
              className="w-full bg-emerald-950 text-emerald-300 font-black py-5 rounded-[2rem] flex items-center justify-center gap-4 hover:bg-black transition-all disabled:opacity-50 text-[10px] uppercase tracking-[0.3em] shadow-2xl"
            >
              {analyzing ? <i className="fa-solid fa-circle-notch fa-spin"></i> : <i className="fa-solid fa-wand-magic-sparkles text-emerald-500"></i>}
              {analyzing ? 'AI is analyzing your style...' : 'Autofill with Gemini AI'}
            </button>
          )}
        </div>

        {/* Right Side: Details Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="bg-white rounded-[3rem] p-10 md:p-14 shadow-xl border border-emerald-50 space-y-8">
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-3 px-1">Pattern Title</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Traditional Mandala Bridal"
                  className="w-full bg-emerald-50/30 border border-emerald-100 rounded-2xl px-6 py-5 outline-none focus:bg-white focus:border-emerald-500 transition-all font-serif italic text-xl text-emerald-950"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-3 px-1">Price (₹)</label>
                  <div className="relative">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-emerald-300 font-bold">₹</span>
                    <input 
                      type="number" 
                      value={mrp}
                      onChange={(e) => setMrp(Number(e.target.value))}
                      className="w-full bg-emerald-50/30 border border-emerald-100 rounded-2xl pl-10 pr-6 py-5 outline-none focus:bg-white focus:border-emerald-500 transition-all font-bold text-emerald-950"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-3 px-1">Collection</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-emerald-50/30 border border-emerald-100 rounded-2xl px-6 py-5 outline-none focus:bg-white focus:border-emerald-500 transition-all font-bold text-emerald-950 appearance-none bg-no-repeat bg-[right_1.5rem_center]"
                    style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2334d399' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'/></svg>")` }}
                  >
                    <option>Bridal</option>
                    <option>Arabic</option>
                    <option>Minimalist</option>
                    <option>Indian</option>
                    <option>Contemporary</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-3 px-1">Full Description</label>
                <textarea 
                  rows={6}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your technique, henna quality, and estimated session duration..."
                  className="w-full bg-emerald-50/30 border border-emerald-100 rounded-3xl px-6 py-5 outline-none focus:bg-white focus:border-emerald-500 transition-all resize-none text-emerald-900 text-sm leading-relaxed"
                ></textarea>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 pt-6">
              <button 
                type="button"
                onClick={onCancel}
                className="flex-1 py-5 text-emerald-300 font-black uppercase text-[10px] tracking-widest hover:text-emerald-900 transition-all"
              >
                Discard
              </button>
              <button 
                type="submit"
                disabled={previews.length === 0}
                className="flex-[2] bg-emerald-600 text-white font-black py-5 rounded-2xl hover:bg-emerald-700 transition-all shadow-2xl text-[10px] uppercase tracking-[0.3em] active:scale-[0.98] disabled:opacity-50"
              >
                Launch Listing
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadForm;
