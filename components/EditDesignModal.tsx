
import React, { useState, useRef } from 'react';
import { HennaDesign } from '../types';
import { CATEGORIES } from '../constants';

interface EditDesignModalProps {
  design: HennaDesign;
  onClose: () => void;
  onSave: (id: string, updatedData: Partial<HennaDesign>) => void;
}

const EditDesignModal: React.FC<EditDesignModalProps> = ({ design, onClose, onSave }) => {
  const [title, setTitle] = useState(design.title);
  const [description, setDescription] = useState(design.description);
  const [mrp, setMrp] = useState(design.mrp);
  const [category, setCategory] = useState(design.category);
  const [images, setImages] = useState<string[]>(design.images || [design.imageUrl]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (selectedFiles) {
      // Added explicit type casting to File[] to fix unknown type error in readAsDataURL
      (Array.from(selectedFiles) as File[]).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImages(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (idx: number) => {
    if (images.length <= 1) return; // Must have at least one image
    setImages(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(design.id, { 
      title, 
      description, 
      mrp, 
      category, 
      images,
      imageUrl: images[0] 
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-[2.5rem] w-full max-w-3xl overflow-hidden shadow-2xl border border-emerald-50 flex flex-col md:flex-row max-h-[90vh]">
        <div className="md:w-1/3 relative bg-emerald-900 flex flex-col p-6">
          <h4 className="text-white font-serif italic text-2xl mb-6">Gallery Management</h4>
          
          <div className="flex-grow overflow-y-auto space-y-4 no-scrollbar">
            {images.map((img, i) => (
              <div key={i} className="relative aspect-square rounded-xl overflow-hidden group shadow-lg">
                <img src={img} className="w-full h-full object-cover" alt="" />
                <button 
                  onClick={() => removeImage(i)}
                  className="absolute top-2 right-2 w-8 h-8 bg-rose-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <i className="fa-solid fa-trash text-xs"></i>
                </button>
                {i === 0 && (
                  <div className="absolute bottom-0 left-0 right-0 bg-emerald-600/80 text-white text-[8px] font-black uppercase text-center py-1">Cover</div>
                )}
              </div>
            ))}
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="w-full aspect-square border-2 border-dashed border-emerald-700/50 rounded-xl flex flex-col items-center justify-center text-emerald-400 hover:bg-emerald-800 transition-all"
            >
              <i className="fa-solid fa-plus text-xl mb-2"></i>
              <span className="text-[10px] font-bold uppercase">Add Photo</span>
            </button>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} multiple className="hidden" />
          </div>
        </div>
        
        <div className="md:w-2/3 p-8 md:p-12 overflow-y-auto">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-bold text-emerald-950 font-serif italic">Edit Product Details</h3>
            <button onClick={onClose} className="text-emerald-300 hover:text-emerald-900 transition-colors">
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-2 px-1">Artistry Title</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-emerald-50 border border-emerald-100 rounded-2xl px-6 py-4 outline-none focus:bg-white focus:border-emerald-500 transition-all font-bold text-emerald-950"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-2 px-1">Price (₹)</label>
                <input 
                  type="number" 
                  value={mrp}
                  onChange={(e) => setMrp(Number(e.target.value))}
                  className="w-full bg-emerald-50 border border-emerald-100 rounded-2xl px-6 py-4 outline-none focus:bg-white focus:border-emerald-500 transition-all font-bold text-emerald-950"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-2 px-1">Collection</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-emerald-50 border border-emerald-100 rounded-2xl px-6 py-4 outline-none focus:bg-white focus:border-emerald-500 transition-all font-bold text-emerald-950"
                >
                  {CATEGORIES.filter(c => c !== 'All').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-2 px-1">Description</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                className="w-full bg-emerald-50 border border-emerald-100 rounded-3xl px-6 py-4 outline-none focus:bg-white focus:border-emerald-500 transition-all text-emerald-900 resize-none text-sm leading-relaxed"
              />
            </div>

            <div className="flex gap-4 pt-6">
              <button 
                type="submit"
                className="flex-grow bg-emerald-800 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-emerald-950 transition-all uppercase text-[10px] tracking-[0.3em]"
              >
                Update Product ({images.length} Photos)
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditDesignModal;
