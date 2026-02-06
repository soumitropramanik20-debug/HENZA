
import React, { useState, useRef } from 'react';

interface EditProfileModalProps {
  initialName: string;
  initialBio?: string;
  initialAvatar: string;
  initialBanner?: string;
  onClose: () => void;
  onSave: (data: { name: string; bio: string; avatar: string; banner: string }) => void;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({ 
  initialName, initialBio = '', initialAvatar, initialBanner = '', onClose, onSave 
}) => {
  const [name, setName] = useState(initialName);
  const [bio, setBio] = useState(initialBio);
  const [avatar, setAvatar] = useState(initialAvatar);
  const [banner, setBanner] = useState(initialBanner);
  
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setter(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, bio, avatar, banner });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-[3rem] w-full max-w-2xl overflow-hidden shadow-2xl border border-emerald-50 max-h-[90vh] overflow-y-auto">
        {/* Banner Section */}
        <div className="relative h-56 bg-emerald-900">
          {banner ? (
            <img src={banner} className="w-full h-full object-cover opacity-60" alt="Banner Preview" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-emerald-800 to-emerald-950 flex items-center justify-center">
               <p className="text-emerald-600 text-[10px] font-black uppercase tracking-widest">No Banner Uploaded</p>
            </div>
          )}
          <button 
            type="button" 
            onClick={() => bannerInputRef.current?.click()}
            className="absolute top-6 right-6 bg-white/20 backdrop-blur-xl border border-white/20 text-white px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-white/40 transition-all shadow-lg"
          >
            <i className="fa-solid fa-camera mr-2"></i> Update Store Banner
          </button>
          <input type="file" ref={bannerInputRef} onChange={(e) => handleFileChange(e, setBanner)} className="hidden" accept="image/*" />
        </div>

        {/* Profile Info */}
        <div className="px-10 pb-10">
          <div className="flex justify-center -translate-y-16">
            <div className="relative group">
              <div className="w-32 h-32 rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl">
                <img src={avatar} className="w-full h-full object-cover" alt="Avatar" />
              </div>
              <button 
                type="button" 
                onClick={() => avatarInputRef.current?.click()}
                className="absolute -bottom-2 -right-2 bg-emerald-600 text-white w-10 h-10 rounded-2xl flex items-center justify-center shadow-2xl border-2 border-white hover:bg-emerald-700 transition-all active:scale-90"
              >
                <i className="fa-solid fa-user-pen text-xs"></i>
              </button>
              <input type="file" ref={avatarInputRef} onChange={(e) => handleFileChange(e, setAvatar)} className="hidden" accept="image/*" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 -mt-8">
            <div className="text-center">
              <h3 className="text-3xl font-bold font-serif italic text-emerald-950">Storefront Identity</h3>
              <p className="text-emerald-400 text-[10px] font-black uppercase tracking-widest mt-1">Configure your public profile</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-3 px-1">Professional Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-emerald-50 border border-emerald-100 rounded-2xl px-6 py-4 outline-none focus:bg-white focus:border-emerald-500 transition-all font-bold text-emerald-950"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-3 px-1">Artistic Statement (Bio)</label>
                <textarea 
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={4}
                  className="w-full bg-emerald-50 border border-emerald-100 rounded-[2rem] px-6 py-5 outline-none focus:bg-white focus:border-emerald-500 transition-all text-emerald-900 resize-none font-medium leading-relaxed"
                  placeholder="Share your heritage, technique, and style..."
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button 
                type="button"
                onClick={onClose}
                className="flex-1 py-4 font-black text-emerald-300 hover:text-emerald-950 transition-all uppercase text-[10px] tracking-widest"
              >
                Discard
              </button>
              <button 
                type="submit"
                className="flex-[2] bg-emerald-800 text-white font-black py-5 rounded-2xl shadow-2xl hover:bg-emerald-950 transition-all uppercase text-[10px] tracking-[0.3em]"
              >
                Save Storefront
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;
