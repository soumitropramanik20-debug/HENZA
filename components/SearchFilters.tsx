
import React from 'react';

export interface FilterState {
  minPrice: number | '';
  maxPrice: number | '';
  minRating: number;
  location: string;
  sortBy: 'relevance' | 'price_low' | 'price_high' | 'top_rated';
}

interface SearchFiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  availableLocations: string[];
}

const SearchFilters: React.FC<SearchFiltersProps> = ({ 
  filters, 
  onFilterChange, 
  searchQuery, 
  onSearchChange,
  availableLocations
}) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const handleReset = () => {
    onFilterChange({
      minPrice: '',
      maxPrice: '',
      minRating: 0,
      location: 'All Locations',
      sortBy: 'relevance'
    });
  };

  const activeFilterCount = [
    filters.minPrice !== '',
    filters.maxPrice !== '',
    filters.minRating > 0,
    filters.location !== 'All Locations'
  ].filter(Boolean).length;

  return (
    <div className="w-full bg-[#f0fdf4] sticky top-16 z-[90] py-4 transition-all border-b border-emerald-100/50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          {/* Search Input */}
          <div className="relative flex-grow w-full">
            <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-emerald-300"></i>
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search artists, styles, or patterns..."
              className="w-full bg-white border border-emerald-100 rounded-2xl pl-14 pr-6 py-4 outline-none focus:border-emerald-500 transition-all text-sm font-medium text-emerald-900 shadow-sm"
            />
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            {/* Filter Toggle */}
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className={`flex-grow md:flex-initial flex items-center justify-center gap-3 px-6 py-4 rounded-2xl font-bold text-sm transition-all border ${
                isExpanded || activeFilterCount > 0 
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg' 
                : 'bg-white text-emerald-900 border-emerald-100 hover:bg-emerald-50'
              }`}
            >
              <i className="fa-solid fa-sliders text-xs"></i>
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-white text-emerald-600 text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sort Dropdown */}
            <select 
              value={filters.sortBy}
              onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value as any })}
              className="flex-grow md:flex-initial bg-white border border-emerald-100 text-emerald-900 text-sm font-bold px-4 py-4 rounded-2xl outline-none focus:border-emerald-500 shadow-sm cursor-pointer"
            >
              <option value="relevance">Relevance</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="top_rated">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Expandable Filter Tray */}
        {isExpanded && (
          <div className="mt-4 p-6 bg-white border border-emerald-100 rounded-3xl shadow-xl animate-in slide-in-from-top-4 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Price Range */}
              <div>
                <label className="block text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-4">Price Range (₹)</label>
                <div className="flex items-center gap-3">
                  <input 
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => onFilterChange({ ...filters, minPrice: e.target.value === '' ? '' : Number(e.target.value) })}
                    className="w-full bg-emerald-50/50 border border-emerald-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-500"
                  />
                  <span className="text-emerald-200">—</span>
                  <input 
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => onFilterChange({ ...filters, maxPrice: e.target.value === '' ? '' : Number(e.target.value) })}
                    className="w-full bg-emerald-50/50 border border-emerald-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Minimum Rating */}
              <div>
                <label className="block text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-4">Artist Rating</label>
                <div className="flex gap-2">
                  {[0, 3, 4, 4.5].map(rating => (
                    <button
                      key={rating}
                      onClick={() => onFilterChange({ ...filters, minRating: rating })}
                      className={`flex-grow py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                        filters.minRating === rating 
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-md' 
                        : 'bg-white text-emerald-400 border-emerald-100 hover:border-emerald-300'
                      }`}
                    >
                      {rating === 0 ? 'Any' : `${rating}+`}
                      {rating !== 0 && <i className="fa-solid fa-star text-[8px] ml-1"></i>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location Selector */}
              <div>
                <label className="block text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-4">Artist Location</label>
                <select 
                  value={filters.location}
                  onChange={(e) => onFilterChange({ ...filters, location: e.target.value })}
                  className="w-full bg-emerald-50/50 border border-emerald-100 rounded-xl px-4 py-3 text-sm outline-none focus:border-emerald-500 text-emerald-900 font-medium"
                >
                  <option>All Locations</option>
                  {availableLocations.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-4 pt-6 border-t border-emerald-50">
              <button 
                onClick={handleReset}
                className="text-emerald-400 hover:text-emerald-600 text-xs font-bold uppercase tracking-widest px-4 py-2"
              >
                Clear All
              </button>
              <button 
                onClick={() => setIsExpanded(false)}
                className="bg-emerald-950 text-white px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-black transition-all shadow-lg"
              >
                Apply Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchFilters;
