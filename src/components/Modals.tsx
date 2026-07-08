import React, { useState } from 'react';
import { X, Calendar, Smile, Sparkles, Phone, Users, CheckCircle, MessageSquare } from 'lucide-react';
import { Vendor, Package } from '../types';

interface PersonalPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (details: { name: string; phone: string; date: string; guests: number }) => void;
}

export function PersonalPlannerModal({ isOpen, onClose, onSubmit }: PersonalPlannerModalProps) {
  const [name, setName] = useState('Ananya Rao');
  const [phone, setPhone] = useState('9876543210');
  const [date, setDate] = useState('2024-11-24');
  const [guests, setGuests] = useState(500);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, phone, date, guests });
    alert('Thank you! A personal premium wedding planner will call you back within 15 minutes.');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-xs flex items-center justify-center p-5">
      <div className="bg-white rounded-2xl border border-[#d9c1c2] w-full max-w-md overflow-hidden shadow-2xl animate-scale-up">
        <div className="p-5 border-b border-[#d9c1c2]/30 flex justify-between items-center bg-[#fcf9f8]">
          <h3 className="font-serif text-xl font-bold text-[#2e000a] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#7a580f]" />
            Request Expert Planner
          </h3>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-[#f0eded] text-[#534344]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Your Full Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 text-xs outline-none focus:border-[#2e000a]"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#867274]" />
              <input 
                type="tel" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 pl-10 text-xs outline-none focus:border-[#2e000a]"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Wedding Date</label>
              <input 
                type="date" 
                value={date} 
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 text-xs outline-none focus:border-[#2e000a]"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Estimated Guests</label>
              <input 
                type="number" 
                value={guests} 
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 text-xs outline-none focus:border-[#2e000a]"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-[#2e000a] text-white py-3.5 rounded-lg text-xs font-bold uppercase tracking-widest shadow-sm active:scale-98 transition-all hover:bg-[#2e000a]/90 mt-4 cursor-pointer"
          >
            Submit Request Info
          </button>
        </form>
      </div>
    </div>
  );
}

interface QuickBookModalProps {
  isOpen: boolean;
  vendor: Vendor | null;
  selectedPackage: Package | null;
  onClose: () => void;
  onSubmit: (details: { date: string; time: string; location: string }) => void;
}

export function QuickBookModal({ isOpen, vendor, selectedPackage, onClose, onSubmit }: QuickBookModalProps) {
  const [date, setDate] = useState('2024-11-24');
  const [time, setTime] = useState('06:00 PM');
  const [location, setLocation] = useState('Jubilee Hills, Hyderabad');

  if (!isOpen || !vendor || !selectedPackage) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ date, time, location });
    alert(`Reservation Confirmed! ${selectedPackage.name} has been added to your Wedding Dashboard planner.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-xs flex items-center justify-center p-5">
      <div className="bg-white rounded-2xl border border-[#d9c1c2] w-full max-w-md overflow-hidden shadow-2xl animate-scale-up">
        <div className="p-5 border-b border-[#d9c1c2]/30 flex justify-between items-center bg-[#fcf9f8]">
          <div>
            <span className="text-[9px] font-bold text-[#7a580f] uppercase tracking-widest">Quick Reservation</span>
            <h3 className="font-serif text-lg font-bold text-[#2e000a] line-clamp-1">Book {vendor.name}</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-[#f0eded] text-[#534344]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="bg-[#f6f3f2] rounded-xl p-4 border border-[#d9c1c2]/40 space-y-1">
            <p className="text-[10px] text-[#534344] font-bold uppercase tracking-wider">Selected Configuration Package</p>
            <p className="font-serif text-base font-bold text-[#2e000a]">{selectedPackage.name}</p>
            <p className="text-xs font-bold text-[#7a580f]">₹{selectedPackage.price.toLocaleString('en-IN')} <span className="text-[10px] font-normal text-[#534344]">/ unit</span></p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Event Date</label>
              <input 
                type="date" 
                value={date} 
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 text-xs outline-none focus:border-[#2e000a]"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Event Start Time</label>
              <input 
                type="text" 
                value={time} 
                onChange={(e) => setTime(e.target.value)}
                placeholder="e.g. 06:00 PM"
                className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 text-xs outline-none focus:border-[#2e000a]"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Event Venue Address</label>
            <input 
              type="text" 
              value={location} 
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 text-xs outline-none focus:border-[#2e000a]"
              required
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-[#2e000a] text-white py-3.5 rounded-lg text-xs font-bold uppercase tracking-widest shadow-sm active:scale-98 transition-all hover:bg-[#2e000a]/90 mt-4 cursor-pointer"
          >
            Confirm Reservation
          </button>
        </form>
      </div>
    </div>
  );
}

interface EnquiryModalProps {
  isOpen: boolean;
  vendor: Vendor | null;
  onClose: () => void;
  onSubmit: (details: { clientName: string; message: string }) => void;
}

export function EnquiryModal({ isOpen, vendor, onClose, onSubmit }: EnquiryModalProps) {
  const [clientName, setClientName] = useState('Ananya Rao');
  const [message, setMessage] = useState('Hi! We love your portfolio. We are hosting our wedding next year and would love to request customized menu pricing and availability.');

  if (!isOpen || !vendor) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ clientName, message });
    alert(`Enquiry Sent! Your message has been safely delivered to ${vendor.name}'s planner workspace.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-xs flex items-center justify-center p-5">
      <div className="bg-white rounded-2xl border border-[#d9c1c2] w-full max-w-md overflow-hidden shadow-2xl animate-scale-up">
        <div className="p-5 border-b border-[#d9c1c2]/30 flex justify-between items-center bg-[#fcf9f8]">
          <h3 className="font-serif text-lg font-bold text-[#2e000a] flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#7a580f]" />
            Inquire with {vendor.name}
          </h3>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-[#f0eded] text-[#534344]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Your Full Name</label>
            <input 
              type="text" 
              value={clientName} 
              onChange={(e) => setClientName(e.target.value)}
              className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 text-xs outline-none focus:border-[#2e000a]"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Message / Requirements</label>
            <textarea 
              value={message} 
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 text-xs outline-none focus:border-[#2e000a] leading-relaxed"
              required
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-[#2e000a] text-white py-3.5 rounded-lg text-xs font-bold uppercase tracking-widest shadow-sm active:scale-98 transition-all hover:bg-[#2e000a]/90 mt-4 cursor-pointer"
          >
            Send Enquiry Message
          </button>
        </form>
      </div>
    </div>
  );
}
