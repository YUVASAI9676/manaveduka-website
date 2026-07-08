import React from 'react';
import { Calendar, Heart, MapPin, Clock, CreditCard, Star, Trash, Award } from 'lucide-react';
import { Booking, Payment, Vendor } from '../types';

interface ClientDashboardProps {
  bookings: Booking[];
  payments: Payment[];
  shortlistedVendors: Vendor[];
  onToggleShortlist: (id: string) => void;
  onNavigateToVendor: (vendor: Vendor) => void;
}

export default function ClientDashboard({ 
  bookings, 
  payments, 
  shortlistedVendors,
  onToggleShortlist,
  onNavigateToVendor
}: ClientDashboardProps) {
  return (
    <div className="pb-24 px-5 pt-8 space-y-10 max-w-xl mx-auto w-full animate-fade-in">
      {/* Welcome Section */}
      <section>
        <p className="text-xs font-bold text-[#7a580f] uppercase tracking-widest mb-1">Namaste, Ananya</p>
        <h2 className="font-serif text-3xl font-bold text-[#2e000a]">Your Wedding Dashboard</h2>
      </section>

      {/* Quick Stats Bento-ish Layout */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#f6f3f2] p-4 rounded-xl border border-[#d9c1c2] flex flex-col justify-between h-32 shadow-2xs">
          <Calendar className="text-[#2e000a] w-6 h-6" />
          <div>
            <p className="font-serif text-4xl font-bold text-[#2e000a] leading-none">
              {String(bookings.length).padStart(2, '0')}
            </p>
            <p className="text-[10px] text-[#534344] font-bold uppercase tracking-wider mt-1">Upcoming</p>
          </div>
        </div>

        <div className="bg-[#ffd07d]/35 p-4 rounded-xl border border-[#7a580f]/30 flex flex-col justify-between h-32 shadow-2xs">
          <Heart className="text-[#7a580f] w-6 h-6 fill-[#7a580f]/20" />
          <div>
            <p className="font-serif text-4xl font-bold text-[#7a580f] leading-none">
              {String(shortlistedVendors.length).padStart(2, '0')}
            </p>
            <p className="text-[10px] text-[#7a580f] font-bold uppercase tracking-wider mt-1">Shortlisted</p>
          </div>
        </div>
      </div>

      {/* Upcoming Bookings Horizontal Scroll */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl font-bold text-[#2e000a]">Upcoming Bookings</h3>
          <button 
            onClick={() => alert('Viewing full interactive calendar roster...')}
            className="text-[#2e000a] text-xs font-bold uppercase tracking-wider hover:underline"
          >
            View All
          </button>
        </div>

        {bookings.length === 0 ? (
          <div className="p-8 text-center bg-[#f6f3f2] rounded-xl border border-[#d9c1c2]/40">
            <p className="text-xs text-[#534344] font-medium mb-3">You don't have any event bookings scheduled yet.</p>
            <p className="text-xs text-[#7a580f] italic">Select a vendor from the explorer list to get started.</p>
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-5 px-5 pb-2">
            {bookings.map((booking) => (
              <div 
                key={booking.id}
                className="min-w-[280px] bg-white rounded-xl border border-[#d9c1c2] overflow-hidden shadow-xs flex-shrink-0 flex flex-col justify-between"
              >
                <div className="h-40 relative">
                  <img 
                    className="w-full h-full object-cover" 
                    src={booking.image} 
                    alt={booking.vendorName} 
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-[#d9c1c2]/40">
                    <span className={`w-2 h-2 rounded-full ${
                      booking.status === 'confirmed' ? 'bg-emerald-600' : 'bg-amber-500'
                    }`}></span>
                    <span className="text-[10px] font-bold text-[#1c1b1b] uppercase tracking-wider">
                      {booking.status}
                    </span>
                  </div>
                </div>

                <div className="p-4 space-y-2 bg-[#fcf9f8]/60">
                  <h4 className="font-serif text-base font-bold text-[#1c1b1b] line-clamp-1">{booking.vendorName}</h4>
                  
                  <div className="flex items-center gap-2 text-[#534344]">
                    <Calendar className="w-3.5 h-3.5 text-[#2e000a] shrink-0" />
                    <span className="text-xs font-semibold">{booking.date} • {booking.time}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-[#534344]">
                    <MapPin className="w-3.5 h-3.5 text-[#2e000a] shrink-0" />
                    <span className="text-xs font-semibold">{booking.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Payment History Section */}
      <section className="space-y-4">
        <h3 className="font-serif text-xl font-bold text-[#2e000a]">Payment History</h3>
        
        <div className="bg-[#f6f3f2] rounded-xl border border-[#d9c1c2] divide-y divide-[#d9c1c2]/40 overflow-hidden shadow-2xs">
          {payments.map((payment) => (
            <div key={payment.id} className="p-4 flex justify-between items-center bg-white/40">
              <div>
                <p className="text-sm font-bold text-[#1c1b1b]">{payment.description}</p>
                <p className="text-[10px] text-[#534344] font-medium tracking-wide mt-0.5">
                  {payment.date} • ID #{payment.id}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-[#2e000a]">{payment.amount}</p>
                <p className={`text-[10px] font-bold uppercase tracking-wider mt-0.5 ${
                  payment.status === 'success' ? 'text-emerald-700' : 'text-red-700'
                }`}>
                  {payment.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* My Shortlist Gallery Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl font-bold text-[#2e000a]">My Shortlist</h3>
          <button 
            onClick={() => alert('Opening shortlist management organizer.')}
            className="text-[#2e000a] text-xs font-bold uppercase tracking-wider hover:underline"
          >
            Manage
          </button>
        </div>

        {shortlistedVendors.length === 0 ? (
          <div className="p-8 text-center bg-[#f6f3f2] rounded-xl border border-[#d9c1c2]/40">
            <Heart className="w-8 h-8 text-[#867274]/50 mx-auto mb-2" />
            <p className="text-xs text-[#534344] font-medium">Your shortlist is empty. Click the heart icon on any vendor card to shortlist them!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {shortlistedVendors.map((vendor) => (
              <div key={vendor.id} className="space-y-2 group cursor-pointer">
                <div 
                  className="aspect-[4/5] rounded-xl overflow-hidden border border-[#d9c1c2] relative shadow-2xs bg-[#eae7e7]"
                >
                  <img 
                    onClick={() => onNavigateToVendor(vendor)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                    src={vendor.image} 
                    alt={vendor.name} 
                  />
                  <button 
                    onClick={() => onToggleShortlist(vendor.id)}
                    className="absolute top-2.5 right-2.5 w-8 h-8 bg-white/90 backdrop-blur-xs rounded-full flex items-center justify-center text-[#2e000a] border border-[#d9c1c2]/40 hover:bg-[#ffd9dd] transition-all"
                  >
                    <Trash className="w-4 h-4 text-[#2e000a]" />
                  </button>
                </div>
                <div onClick={() => onNavigateToVendor(vendor)}>
                  <p className="text-xs font-bold text-[#1c1b1b] truncate pr-1">{vendor.name}</p>
                  <p className="text-[10px] text-[#534344] font-medium uppercase tracking-wider flex items-center gap-1 mt-0.5">
                    <span>{vendor.category}</span>
                    <span>•</span>
                    <span className="flex items-center font-bold text-[#7a580f]">{vendor.rating}★</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
