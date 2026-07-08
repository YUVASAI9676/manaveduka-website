import React, { useState } from 'react';
import { MapPin, Search, Star, ArrowRight, Heart, Sparkles, Building, Utensils, Camera, Music, Sparkle } from 'lucide-react';
import { Vendor, Category } from '../types';

interface ClientExploreProps {
  vendors: Vendor[];
  onSelectVendor: (vendor: Vendor) => void;
  onOpenPlannerModal: () => void;
  shortlistedIds: string[];
  onToggleShortlist: (id: string) => void;
}

export default function ClientExplore({ 
  vendors, 
  onSelectVendor, 
  onOpenPlannerModal,
  shortlistedIds,
  onToggleShortlist
}: ClientExploreProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationTerm, setLocationTerm] = useState('Hyderabad, Telangana');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  // Category list with corresponding Lucide icons
  const categories: { name: Category; icon: React.ReactNode }[] = [
    { name: 'Halls', icon: <Building className="w-7 h-7" /> },
    { name: 'Catering', icon: <Utensils className="w-7 h-7" /> },
    { name: 'Photography', icon: <Camera className="w-7 h-7" /> },
    { name: 'Decoration', icon: <Sparkles className="w-7 h-7" /> },
    { name: 'Music & Entertainment', icon: <Music className="w-7 h-7" /> }
  ];

  // Filter vendors based on category, search term, and location
  const filteredVendors = vendors.filter(vendor => {
    const matchesCategory = selectedCategory ? vendor.category === selectedCategory : true;
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          vendor.about.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          vendor.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = vendor.location.toLowerCase().includes(locationTerm.split(',')[0].trim().toLowerCase());
    return matchesCategory && matchesSearch && matchesLocation;
  });

  return (
    <div className="pb-24 animate-fade-in">
      {/* Hero Welcome Header */}
      <section className="px-5 pt-8 pb-6">
        <div className="mb-6 max-w-xl">
          <h2 className="font-serif text-4xl font-bold text-[#2e000a] leading-tight md:text-5xl">
            Plan Your Dream <br />
            <span className="italic font-normal text-[#7a580f] font-serif">Celebration</span>
          </h2>
          <p className="text-sm text-[#534344] mt-2 font-sans font-medium">
            Discover the finest venues and vendors for your special day.
          </p>
        </div>

        {/* Search Bento-style Box */}
        <div className="bg-[#f0eded] border border-[#d9c1c2] p-2.5 rounded-xl shadow-xs max-w-xl">
          <div className="flex items-center gap-3 px-3 py-3 border-b border-[#d9c1c2]/30 bg-transparent">
            <MapPin className="text-[#2e000a] w-5 h-5 flex-shrink-0" />
            <input 
              type="text" 
              value={locationTerm}
              onChange={(e) => setLocationTerm(e.target.value)}
              className="bg-transparent border-none focus:ring-0 w-full text-sm placeholder-[#534344]/60 outline-none text-[#1c1b1b] font-medium"
              placeholder="e.g. Hyderabad, Telangana"
            />
          </div>
          <div className="flex items-center gap-3 px-3 py-3 bg-transparent">
            <Search className="text-[#2e000a] w-5 h-5 flex-shrink-0" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent border-none focus:ring-0 w-full text-sm placeholder-[#534344]/60 outline-none text-[#1c1b1b] font-medium"
              placeholder="Search venues, caterers, decorators..."
            />
          </div>
        </div>
      </section>

      {/* Category Icons Selector */}
      <section className="px-5 mb-10 overflow-x-auto no-scrollbar">
        <div className="flex gap-6 min-w-max pb-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.name;
            return (
              <div 
                key={cat.name}
                onClick={() => setSelectedCategory(isActive ? null : cat.name)}
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-105 active:scale-95 ${
                  isActive 
                    ? 'bg-[#ffd07d] text-[#7a580f] border-2 border-[#7a580f] shadow-sm' 
                    : 'bg-[#eae7e7] text-[#2e000a] hover:bg-[#ffd9dd]/40'
                }`}>
                  {cat.icon}
                </div>
                <span className={`text-xs font-bold tracking-wide uppercase ${
                  isActive ? 'text-[#7a580f]' : 'text-[#1c1b1b]'
                }`}>
                  {cat.name.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Vendors */}
      <section className="mb-10">
        <div className="flex items-center justify-between px-5 mb-5">
          <h3 className="font-serif text-2xl font-bold text-[#2e000a]">
            {selectedCategory ? `${selectedCategory} Matches` : 'Featured Vendors'}
          </h3>
          <button 
            onClick={() => setSelectedCategory(null)}
            className="text-[#2e000a] text-xs font-bold uppercase tracking-wider hover:underline"
          >
            View All
          </button>
        </div>

        {filteredVendors.length === 0 ? (
          <div className="px-5 py-12 text-center bg-[#f6f3f2] mx-5 rounded-2xl border border-[#d9c1c2]/40">
            <p className="text-sm text-[#534344] font-medium">No premium vendors match your current selection.</p>
            <button 
              onClick={() => { setSelectedCategory(null); setSearchTerm(''); }}
              className="mt-3 text-xs text-[#7a580f] font-bold underline"
            >
              Reset Search & Filters
            </button>
          </div>
        ) : (
          <div className="flex gap-5 overflow-x-auto no-scrollbar px-5 pb-4">
            {filteredVendors.map((vendor) => {
              const isShortlisted = shortlistedIds.includes(vendor.id);
              return (
                <div 
                  key={vendor.id}
                  className="min-w-[290px] w-[290px] bg-[#fcf9f8] rounded-xl border border-[#d9c1c2] overflow-hidden group hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="h-48 relative overflow-hidden cursor-pointer" onClick={() => onSelectVendor(vendor)}>
                    <img 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      src={vendor.image} 
                      alt={vendor.name} 
                    />
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleShortlist(vendor.id);
                      }}
                      className="absolute top-3 right-3 bg-white/90 p-2 rounded-full shadow-xs hover:bg-[#ffd9dd] hover:text-[#2e000a] transition-all"
                      aria-label="Add to shortlist"
                    >
                      <Heart className={`w-4 h-4 ${isShortlisted ? 'fill-[#2e000a] text-[#2e000a]' : 'text-[#2e000a]'}`} />
                    </button>
                  </div>

                  <div className="p-4 flex-grow flex flex-col justify-between cursor-pointer" onClick={() => onSelectVendor(vendor)}>
                    <div>
                      <div className="flex justify-between items-start mb-1 gap-2">
                        <h4 className="font-serif text-base font-bold text-[#1c1b1b] leading-tight group-hover:text-[#2e000a] transition-colors">
                          {vendor.name}
                        </h4>
                        <div className="flex items-center gap-0.5 shrink-0 bg-[#ffd07d]/20 px-1.5 py-0.5 rounded text-xs font-bold text-[#7a580f]">
                          <Star className="w-3.5 h-3.5 fill-[#7a580f] text-[#7a580f]" />
                          <span>{vendor.rating}</span>
                        </div>
                      </div>

                      <p className="text-xs text-[#534344] flex items-center gap-1 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-[#2e000a]" /> 
                        {vendor.location}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#d9c1c2]/30 flex justify-between items-end">
                      <div>
                        <p className="text-[10px] text-[#534344] uppercase font-bold tracking-wider">Starting Price</p>
                        <p className="font-serif text-lg font-bold text-[#2e000a]">
                          ₹{vendor.priceValue.toLocaleString('en-IN')}{' '}
                          <span className="text-[#534344] font-sans font-normal text-xs">{vendor.priceUnit}</span>
                        </p>
                      </div>
                      <div className="text-xs text-[#7a580f] font-bold uppercase tracking-wider flex items-center gap-1">
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Popular Packages */}
      <section className="px-5 mb-10">
        <h3 className="font-serif text-2xl font-bold text-[#2e000a] mb-6">Popular Packages</h3>
        <div className="grid grid-cols-1 gap-4 max-w-xl">
          {/* Package 1 */}
          <div 
            onClick={() => {
              const vendor = vendors.find(v => v.id === 'royal-saffron-catering');
              if (vendor) onSelectVendor(vendor);
            }}
            className="bg-[#f6f3f2] p-4 rounded-xl border border-[#d9c1c2] flex gap-4 items-center group cursor-pointer hover:bg-[#f0eded] transition-all duration-300"
          >
            <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPc4XKNyxAHmO9iJ-yLiYZFAh_toT-y96P2HJQ6lALBUty6SZYEdBou9UvnrQbvTsY6kZ-yZPMyxUNxKSafsemlg92gDMcATIDfpilVJNjH5LXZcNExb1Vw88Si91S-sBtp_CpEXHlfT7ae2Ue_KjJPIJ8-TXxDU6yVvXnNdBMfQEFeNT4dspDd360P-gfddBgOUG2bToBG5OGygllsfZJKtg1y8JiBEWg-0qOnxJcp1nDmJCDcLsBAA" 
                alt="Cinematic Wedding Story" 
              />
            </div>
            <div className="flex-grow min-w-0">
              <span className="text-[9px] font-bold uppercase tracking-widest text-[#7a580f] bg-[#ffd07d]/20 px-2 py-0.5 rounded-full inline-block mb-1">
                Most Selected
              </span>
              <h4 className="font-serif text-base font-bold text-[#1c1b1b] leading-tight truncate">
                Cinematic Wedding Story
              </h4>
              <p className="text-xs text-[#534344] font-medium mt-0.5">Photo + Video + Drone + Album</p>
              <div className="flex justify-between items-end mt-2">
                <span className="font-bold text-[#2e000a] text-sm">₹75,000</span>
                <span className="text-xs font-bold text-[#2e000a] uppercase tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Book <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>

          {/* Package 2 */}
          <div 
            onClick={() => {
              const vendor = vendors.find(v => v.id === 'royal-saffron-catering');
              if (vendor) onSelectVendor(vendor);
            }}
            className="bg-[#f6f3f2] p-4 rounded-xl border border-[#d9c1c2] flex gap-4 items-center group cursor-pointer hover:bg-[#f0eded] transition-all duration-300"
          >
            <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuADajWycoZrlT1QJMwLwb0yvFLtbVmI7iZ5JYJEJbBux1GlIyAtTKDBTUtoo6ogexvXIEeCLd-AAj3QIAuKEZcIhpRETqmYx9c8ZqM9U_nG2_0UOSWMJwPwDFB9nbhMKCYn5iFwvahevDegWC6Mqc9JrMUg_H4sXHXPSDQx0J4T_JpszjEQ7Rl_PwAS-AGX_Egfn7SE16nJJomcBw4QelNBSCe3W3PyS9xvjOBX8MnrZC7iITMLbS6pvg" 
                alt="Traditional Mehndi Gala" 
              />
            </div>
            <div className="flex-grow min-w-0">
              <span className="text-[9px] font-bold uppercase tracking-widest text-[#534344] bg-[#eae7e7] px-2 py-0.5 rounded-full inline-block mb-1">
                Best Value
              </span>
              <h4 className="font-serif text-base font-bold text-[#1c1b1b] leading-tight truncate">
                Traditional Mehndi Gala
              </h4>
              <p className="text-xs text-[#534344] font-medium mt-0.5">Decor + Henna + Live Music</p>
              <div className="flex justify-between items-end mt-2">
                <span className="font-bold text-[#2e000a] text-sm">₹45,000</span>
                <span className="text-xs font-bold text-[#2e000a] uppercase tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Book <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium CTA personal planner */}
      <section className="px-5 max-w-xl">
        <div className="bg-[#4d0e1d] text-white p-6 rounded-2xl relative overflow-hidden shadow-md">
          <div className="relative z-10 max-w-[70%]">
            <h3 className="font-serif text-2xl font-bold text-[#ffb2bb] mb-2 leading-tight">
              Need a Personal Planner?
            </h3>
            <p className="text-xs text-[#ffb2bb]/90 font-medium leading-relaxed mb-6">
              Let our experts handle the details while you enjoy the moments.
            </p>
            <button 
              onClick={onOpenPlannerModal}
              className="bg-[#ffd07d] text-[#271900] px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm active:scale-95 transition-all hover:bg-[#ffd07d]/90 cursor-pointer"
            >
              Get Expert Help
            </button>
          </div>
          {/* Large bottom background decoration */}
          <div className="absolute -bottom-6 -right-6 opacity-15">
            <Sparkle className="w-36 h-36 text-[#ffd9dd]" />
          </div>
        </div>
      </section>
    </div>
  );
}
