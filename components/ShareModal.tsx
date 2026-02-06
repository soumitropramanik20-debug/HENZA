
import React, { useState } from 'react';

interface ShareModalProps {
  title: string;
  url: string;
  imageUrl?: string;
  onClose: () => void;
}

const ShareModal: React.FC<ShareModalProps> = ({ title, url, imageUrl, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    { name: 'WhatsApp', icon: 'fa-whatsapp', color: 'bg-emerald-500', link: `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}` },
    { name: 'Twitter', icon: 'fa-x-twitter', color: 'bg-black', link: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}` },
    { name: 'Email', icon: 'fa-envelope', color: 'bg-emerald-600', link: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent('Check this out on Henza: ' + url)}` },
  ];

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl border border-emerald-50">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-emerald-950 font-serif">Share</h3>
            <button onClick={onClose} className="text-emerald-900 hover:bg-emerald-50 w-8 h-8 rounded-full flex items-center justify-center transition-colors">
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>
          </div>

          {imageUrl && (
            <div className="mb-6 rounded-2xl overflow-hidden aspect-video bg-emerald-50 relative group">
              <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                <p className="text-white font-bold text-sm truncate">{title}</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-4 mb-8">
            {shareOptions.map((option) => (
              <a
                key={option.name}
                href={option.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 group"
              >
                <div className={`${option.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 transition-transform`}>
                  <i className={`fa-brands ${option.icon}`}></i>
                </div>
                <span className="text-xs font-bold text-emerald-900">{option.name}</span>
              </a>
            ))}
          </div>

          <div className="relative">
            <label className="block text-[10px] font-bold text-emerald-800 uppercase tracking-widest mb-2 px-1">Page Link</label>
            <div className="flex bg-emerald-50 border border-emerald-100 rounded-2xl p-1.5 focus-within:border-emerald-400 transition-colors">
              <input
                type="text"
                readOnly
                value={url}
                className="flex-grow bg-transparent px-3 text-xs text-emerald-900 outline-none"
              />
              <button
                onClick={handleCopy}
                className={`px-4 py-2 rounded-xl font-bold text-xs transition-all ${
                  copied ? 'bg-emerald-500 text-white' : 'bg-emerald-700 text-white hover:bg-emerald-800'
                }`}
              >
                {copied ? <i className="fa-solid fa-check mr-1"></i> : null}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
