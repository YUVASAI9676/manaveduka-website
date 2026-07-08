import React, { useState } from 'react';
import { MapPin, Star, CheckCircle, Award, MessageSquare, Calendar, ChevronRight, Info, Heart, Share2, Sparkle } from 'lucide-react';
import { Vendor, Package } from '../types';

interface VendorDetailProps {
  vendor: Vendor;
  onBack: () => void;
  onBook: (pkg: Package) => void;
  onSendEnquiry: () => void;
  isFavorited: boolean;
  onToggleFavorite: () => void;
}

export default function VendorDetail({ 
  vendor, 
  onBack, 
  onBook, 
  onSendEnquiry,
  isFavorited,
  onToggleFavorite
}: VendorDetailProps) {
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: vendor.name,
        text: vendor.about,
        url: window.location.href,
      }).catch(console.error);
    } else {
      alert(`Link to ${vendor.name} copied to clipboard!`);
    }
  };

  return (
    <div className="pb-36 bg-[#fcf9f8] animate-fade-in relative min-h-screen">
      {/* Top Navbar */}
      <nav className="w-full sticky top-0 z-50 bg-[#fcf9f8]/95 backdrop-blur-md border-b border-[#d9c1c2] flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack} 
            className="p-1 rounded-full hover:bg-[#f0eded] text-[#2e000a] transition-all active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-6 h-6 rotate-180" />
          </button>
          <span className="font-serif text-2xl font-bold text-[#2e000a] italic">ManaVeduka</span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleShare} 
            className="p-1.5 rounded-full hover:bg-[#f0eded] text-[#534344] transition-all cursor-pointer"
            aria-label="Share"
          >
            <Share2 className="w-5 h-5" />
          </button>
          <button 
            onClick={onToggleFavorite} 
            className="p-1.5 rounded-full hover:bg-[#f0eded] text-[#2e000a] transition-all cursor-pointer"
            aria-label="Shortlist"
          >
            <Heart className={`w-5 h-5 ${isFavorited ? 'fill-[#2e000a] text-[#2e000a]' : 'text-[#534344]'}`} />
          </button>
        </div>
      </nav>

      {/* Hero Bento Gallery */}
      <section className="px-5 mt-6 max-w-3xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 h-[280px] md:h-[380px]">
          {/* Main Large Image */}
          <div className="col-span-2 row-span-2 rounded-xl overflow-hidden bg-[#eae7e7] relative group shadow-sm border border-[#d9c1c2]/40">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src={vendor.images[0] || vendor.image} 
              alt={`${vendor.name} Signature`} 
            />
            <div className="absolute bottom-4 left-4 bg-[#2e000a]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-white text-[11px] font-bold uppercase tracking-wider">
              Signature Gallery
            </div>
          </div>

          {/* Samosa/appetizer image */}
          <div className="rounded-xl overflow-hidden bg-[#eae7e7] group shadow-sm border border-[#d9c1c2]/40">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              src={vendor.images[1] || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOICGd36yf3MuWokTwacoMBFlKGJEzIRfhWwTgr-0RT0IYstTkVL9TJeXRNuuH37NBZ2HxNmU___R5k_oa0_QkaQ6VDkchne14K61SzlzAxhBMboF2vB9YONpmqRC1cLgP6Ov1z3I7z7fsEIZu-wYzHmqWtIyLqT4hAecQLlwfPl8YCWDzkGN8bw7y7diFgAMCbxr-56ImlKArXdd0dxJr3rvKlJQwJwx91NZx0J78wB2GiWBh6IgjBQ'} 
              alt="Appetizer presentation" 
            />
          </div>

          {/* Servers/outdoor image */}
          <div className="rounded-xl overflow-hidden bg-[#eae7e7] relative group shadow-sm border border-[#d9c1c2]/40">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              src={vendor.images[2] || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK_ccQPgCmjtSFjzcfHNxUqZC1SB10GBBcHdLjxdUUqj1MT201M63w2e7g-uzWIWGCTYZyhrQBDWNTfK77FBTd6CDs7zBZScx8Ng_HcooHBcpThvz-ftWkxlLcp5gaOrkyNxXgMp4AlAmif7uk4vEF7UEQr7oMOwddiRdzC6T27mdFoPHA3h5JgDXzQF8ooVPjGhvS7EexeAUf9ZgF-6f6zfvYW0BpjRX4nK6aNAfISNa747kG1xIdwQ'} 
              alt="Outdoor catering layout" 
            />
            <div className="absolute inset-0 flex items-center justify-center bg-[#2e000a]/50 text-white font-bold text-xs uppercase tracking-widest cursor-pointer hover:bg-[#2e000a]/65 transition-all">
              +12 Photos
            </div>
          </div>
        </div>
      </section>

      {/* Vendor Title, Rating, Location */}
      <section className="px-5 mt-8 max-w-xl mx-auto">
        <div className="flex justify-between items-start gap-4">
          <div>
            <h2 className="font-serif text-3xl font-bold text-[#2e000a] leading-tight md:text-4xl">
              {vendor.name}
            </h2>
            <div className="flex items-center gap-1.5 mt-2 text-[#534344]">
              <MapPin className="text-[#7a580f] w-4 h-4 shrink-0" />
              <p className="text-sm font-medium">{vendor.location}</p>
            </div>
          </div>

          <div className="flex flex-col items-end shrink-0">
            <div className="flex items-center bg-[#ffd07d] text-[#271900] px-2.5 py-1 rounded-lg shadow-2xs font-bold text-sm">
              <Star className="w-4 h-4 fill-[#7a580f] text-[#7a580f] mr-1 shrink-0" />
              <span>{vendor.rating}</span>
            </div>
            <p className="text-[10px] text-[#534344] font-bold uppercase tracking-wider mt-1.5">{vendor.reviewsCount} Reviews</p>
          </div>
        </div>

        {/* Tags / Badges row */}
        <div className="flex flex-wrap gap-2 mt-5">
          {vendor.tags.map((tag) => (
            <span 
              key={tag} 
              className="px-3.5 py-1 bg-[#ffd9dd] text-[#3e0313] font-bold text-xs rounded-full uppercase tracking-wider border border-[#d9c1c2]/30"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* Decorative Divider with Ornament */}
      <div className="px-5 my-10 flex items-center justify-center max-w-xl mx-auto">
        <div className="h-[1px] w-full bg-[#d9c1c2]/40"></div>
        <span className="mx-4 text-[#7a580f] animate-pulse">
          <Sparkle className="w-5 h-5" />
        </span>
        <div className="h-[1px] w-full bg-[#d9c1c2]/40"></div>
      </div>

      {/* About Section */}
      <section className="px-5 max-w-xl mx-auto">
        <h3 className="font-serif text-2xl font-bold text-[#2e000a] mb-4">About the Caterer</h3>
        <p className="text-sm text-[#534344] leading-relaxed font-medium">
          {vendor.about}
        </p>
      </section>

      {/* Dynamic Catering Packages section */}
      <section className="px-5 mt-12 max-w-xl mx-auto">
        <div className="flex justify-between items-end mb-6">
          <h3 className="font-serif text-2xl font-bold text-[#2e000a]">Catering Packages</h3>
          <button 
            onClick={() => alert('Downloading official Menu PDF...')}
            className="text-xs font-bold text-[#7a580f] underline uppercase tracking-widest hover:text-[#2e000a]"
          >
            Download Menu
          </button>
        </div>

        <div className="space-y-6">
          {vendor.packages.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;
            return (
              <div 
                key={pkg.id} 
                className={`border rounded-xl p-6 transition-all duration-300 relative overflow-hidden ${
                  pkg.isPopular 
                    ? 'border-2 border-[#7a580f] bg-[#ffd07d]/5' 
                    : 'border-[#d9c1c2] bg-white'
                }`}
              >
                {pkg.isPopular && (
                  <div className="absolute top-0 right-0 bg-[#7a580f] text-white px-4 py-1 text-[9px] font-bold uppercase tracking-wider rounded-bl-xl">
                    POPULAR
                  </div>
                )}

                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xs font-bold tracking-widest text-[#2e000a] uppercase mb-1">{pkg.name}</h4>
                    <p className="font-serif text-2xl font-bold text-[#7a580f]">
                      ₹{pkg.price.toLocaleString('en-IN')}{' '}
                      <span className="text-xs font-sans font-medium text-[#534344] uppercase tracking-normal">/ plate</span>
                    </p>
                  </div>
                  {!pkg.isPopular && <Info className="w-5 h-5 text-[#867274] cursor-pointer" />}
                </div>

                <ul className="space-y-3 mb-6">
                  {pkg.inclusions.map((inc, i) => (
                    <li key={i} className="flex items-start gap-3">
                      {pkg.isPopular ? (
                        <Award className="w-4 h-4 text-[#7a580f] shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle className="w-4 h-4 text-[#2e000a] shrink-0 mt-0.5" />
                      )}
                      <span className="text-xs text-[#534344] font-medium leading-relaxed">{inc}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => onBook(pkg)}
                  className={`w-full py-3 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 active:scale-98 ${
                    pkg.isPopular 
                      ? 'bg-[#2e000a] text-white hover:bg-[#2e000a]/90 shadow-md' 
                      : 'border border-[#2e000a] text-[#2e000a] hover:bg-[#ffd9dd]/35'
                  }`}
                >
                  Select This Package
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reviews Section */}
      <section className="px-5 mt-12 max-w-xl mx-auto">
        <h3 className="font-serif text-2xl font-bold text-[#2e000a] mb-6">Recent Reviews</h3>
        <div className="space-y-6">
          {vendor.reviews.length === 0 ? (
            <p className="text-xs text-[#534344] italic">No reviews yet for this listing. Be the first to leave one!</p>
          ) : (
            vendor.reviews.map((rev) => (
              <div key={rev.id} className="border-b border-[#d9c1c2]/30 pb-6">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-[#d9c1c2]">
                    <img className="w-full h-full object-cover" src={rev.avatar} alt={rev.author} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1c1b1b]">{rev.author}</p>
                    <div className="flex text-[#ffd07d] mt-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3.5 h-3.5 ${i < Math.floor(rev.rating) ? 'fill-[#7a580f] text-[#7a580f]' : 'text-[#d9c1c2]'}`} 
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#534344] italic font-medium leading-relaxed pl-14">
                  {rev.text}
                </p>
              </div>
            ))
          )}
        </div>
        
        {vendor.reviews.length > 0 && (
          <button 
            onClick={() => alert('Loading verified community reviews...')}
            className="w-full mt-6 py-3 text-xs font-bold text-[#7a580f] uppercase tracking-widest hover:text-[#2e000a]"
          >
            View All {vendor.reviewsCount} Reviews
          </button>
        )}
      </section>

      {/* Fixed Action Footer */}
      <div className="fixed bottom-0 left-0 w-full bg-[#f0eded]/95 border-t border-[#d9c1c2] z-50 px-5 py-4 flex gap-4 shadow-lg backdrop-blur-md">
        <button 
          onClick={onSendEnquiry}
          className="flex-1 border border-[#2e000a] text-[#2e000a] py-3 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 active:bg-[#ffd9dd]/35 cursor-pointer transition-colors"
        >
          <MessageSquare className="w-4 h-4 shrink-0" />
          Send Enquiry
        </button>
        <button 
          onClick={() => {
            if (vendor.packages.length > 0) {
              onBook(vendor.packages[0]);
            } else {
              alert('Caterer is fully booked. Let us check availability.');
            }
          }}
          className="flex-1 bg-[#2e000a] text-white py-3 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-transform cursor-pointer"
        >
          <Calendar className="w-4 h-4 shrink-0" />
          Book Now
        </button>
      </div>
    </div>
  );
}
