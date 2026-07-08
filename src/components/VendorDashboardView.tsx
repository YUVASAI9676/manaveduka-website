import React, { useState } from 'react';
import { 
  Calendar, DollarSign, Users, Eye, ArrowRight, Clock, 
  MessageSquare, Settings, Plus, Trash, ShieldCheck, Award, Sparkles 
} from 'lucide-react';
import { Enquiry, Package } from '../types';

interface VendorDashboardViewProps {
  vendorName: string;
  vendorCategory: string;
  enquiries: Enquiry[];
  packages: Package[];
  onAddPackage: (pkg: Package) => void;
  onRespondToEnquiry: (id: string) => void;
}

export default function VendorDashboardView({ 
  vendorName, 
  vendorCategory, 
  enquiries, 
  packages,
  onAddPackage,
  onRespondToEnquiry 
}: VendorDashboardViewProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'enquiries' | 'packages'>('overview');
  const [newPkgName, setNewPkgName] = useState('');
  const [newPkgPrice, setNewPkgPrice] = useState(50000);
  const [newInclusionText, setNewInclusionText] = useState('');
  const [isAddingPkg, setIsAddingPkg] = useState(false);

  const handleCreatePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPkgName.trim()) {
      alert('Package name is required.');
      return;
    }
    onAddPackage({
      id: `pkg-${Date.now()}`,
      name: newPkgName,
      price: newPkgPrice,
      inclusions: [newInclusionText.trim() || 'Custom curated premium menu service']
    });
    setNewPkgName('');
    setNewPkgPrice(50000);
    setNewInclusionText('');
    setIsAddingPkg(false);
  };

  return (
    <div className="pb-24 px-5 pt-8 space-y-8 max-w-xl mx-auto w-full animate-fade-in">
      
      {/* Welcome header */}
      <section className="flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-[#7a580f] uppercase tracking-widest mb-1">Partner Dashboard</p>
          <h2 className="font-serif text-3xl font-bold text-[#2e000a]">{vendorName || 'Royal Saffron Catering'}</h2>
          <p className="text-xs text-[#534344] font-medium mt-1 uppercase tracking-wider">{vendorCategory || 'Catering'}</p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#ffd07d]/20 text-[#7a580f] text-[10px] font-bold uppercase tracking-wider rounded-full border border-[#ffd07d]/30">
          <Award className="w-3.5 h-3.5" />
          <span>Verified Partner</span>
        </div>
      </section>

      {/* Internal Navigation Tabs */}
      <div className="flex border-b border-[#d9c1c2]/50">
        {(['overview', 'enquiries', 'packages'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeTab === tab 
                ? 'border-[#2e000a] text-[#2e000a]' 
                : 'border-transparent text-[#534344]/70 hover:text-[#2e000a]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl border border-[#d9c1c2] flex flex-col justify-between h-32 shadow-2xs">
              <DollarSign className="text-[#7a580f] w-5 h-5" />
              <div>
                <p className="font-serif text-3xl font-bold text-[#2e000a]">₹4.8L</p>
                <p className="text-[9px] text-[#534344] font-bold uppercase tracking-widest mt-1">Estimated Revenue</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#d9c1c2] flex flex-col justify-between h-32 shadow-2xs">
              <Eye className="text-[#2e000a] w-5 h-5" />
              <div>
                <p className="font-serif text-3xl font-bold text-[#2e000a]">1,280</p>
                <p className="text-[9px] text-[#534344] font-bold uppercase tracking-widest mt-1">Profile Views</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#d9c1c2] flex flex-col justify-between h-32 shadow-2xs">
              <Users className="text-[#2e000a] w-5 h-5" />
              <div>
                <p className="font-serif text-3xl font-bold text-[#2e000a]">18</p>
                <p className="text-[9px] text-[#534344] font-bold uppercase tracking-widest mt-1">Total Bookings</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-[#d9c1c2] flex flex-col justify-between h-32 shadow-2xs">
              <MessageSquare className="text-[#7a580f] w-5 h-5" />
              <div>
                <p className="font-serif text-3xl font-bold text-[#7a580f]">
                  {enquiries.length}
                </p>
                <p className="text-[9px] text-[#7a580f] font-bold uppercase tracking-widest mt-1">Active Enquiries</p>
              </div>
            </div>
          </div>

          {/* Quick Schedule summary */}
          <div className="bg-[#f6f3f2]/60 p-5 rounded-xl border border-[#d9c1c2]/60 shadow-2xs space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-serif text-lg font-bold text-[#2e000a] flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#2e000a]" />
                Upcoming Calendar Slots
              </h3>
              <button 
                onClick={() => alert('Opening scheduler slot managers.')}
                className="text-xs font-bold text-[#7a580f] hover:underline"
              >
                Manage
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-3 bg-white rounded-lg border border-[#d9c1c2]/40 flex justify-between items-center">
                <div>
                  <p className="text-xs font-bold text-[#1c1b1b]">Luxury Sangeet Gala Event</p>
                  <p className="text-[10px] text-[#534344] font-medium mt-0.5">Nov 24, 2024 • Jubilee Hills Ballroom</p>
                </div>
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[9px] font-bold rounded-full uppercase tracking-wider">
                  Confirmed
                </span>
              </div>

              <div className="p-3 bg-white rounded-lg border border-[#d9c1c2]/40 flex justify-between items-center">
                <div>
                  <p className="text-xs font-bold text-[#1c1b1b]">Royal Saffron Dinner Catering</p>
                  <p className="text-[10px] text-[#534344] font-medium mt-0.5">Dec 05, 2024 • Gachibowli Lawns</p>
                </div>
                <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[9px] font-bold rounded-full uppercase tracking-wider">
                  Pending
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ENQUIRIES TAB */}
      {activeTab === 'enquiries' && (
        <section className="space-y-4">
          <h3 className="font-serif text-xl font-bold text-[#2e000a]">Wedding Enquiries</h3>

          {enquiries.length === 0 ? (
            <div className="p-8 text-center bg-[#f6f3f2] rounded-xl border border-[#d9c1c2]/40">
              <MessageSquare className="w-8 h-8 text-[#867274]/50 mx-auto mb-2" />
              <p className="text-xs text-[#534344] font-medium">No new client wedding enquiries at this moment.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {enquiries.map((enq) => (
                <div 
                  key={enq.id}
                  className="bg-white rounded-xl border border-[#d9c1c2] p-5 shadow-2xs space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-serif text-lg font-bold text-[#1c1b1b]">{enq.clientName}</h4>
                      <p className="text-xs text-[#534344] font-medium mt-0.5">{enq.category}</p>
                    </div>
                    <span className={`px-2.5 py-1 text-[9px] font-bold rounded-full uppercase tracking-widest ${
                      enq.status === 'urgent' 
                        ? 'bg-[#2e000a] text-white' 
                        : 'bg-[#ffd07d]/35 text-[#7a580f]'
                    }`}>
                      {enq.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[#534344]">
                    <Clock className="w-4 h-4 text-[#2e000a] shrink-0" />
                    <span className="text-xs font-semibold">Requested Date: {enq.date}</span>
                  </div>

                  <div className="pt-3 border-t border-[#d9c1c2]/30 flex gap-3">
                    <button 
                      onClick={() => onRespondToEnquiry(enq.id)}
                      className="flex-1 bg-[#2e000a] hover:bg-[#2e000a]/90 text-white py-2.5 rounded text-xs font-bold uppercase tracking-wider shadow-2xs active:scale-98 transition-all cursor-pointer"
                    >
                      Respond Quote
                    </button>
                    <button 
                      onClick={() => alert('Enquiry safely archived.')}
                      className="flex-1 border border-[#d9c1c2] hover:bg-[#ffd9dd]/30 text-[#534344] py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* PACKAGES TAB */}
      {activeTab === 'packages' && (
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-serif text-xl font-bold text-[#2e000a]">Catering Packages</h3>
            <button 
              onClick={() => setIsAddingPkg(!isAddingPkg)}
              className="px-3 py-1.5 bg-[#2e000a] text-white text-[10px] font-bold uppercase tracking-wider rounded-lg flex items-center gap-1 cursor-pointer hover:bg-[#2e000a]/90 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Package</span>
            </button>
          </div>

          {/* Add package form */}
          {isAddingPkg && (
            <form onSubmit={handleCreatePackage} className="bg-[#f6f3f2] border border-[#d9c1c2] rounded-xl p-5 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#2e000a]">New Package Setup</h4>
              
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold text-[#534344] uppercase tracking-widest">Package Name</label>
                <input 
                  type="text" 
                  value={newPkgName}
                  onChange={(e) => setNewPkgName(e.target.value)}
                  placeholder="e.g. Imperial Heritage Banquet"
                  className="w-full bg-white border border-[#d9c1c2] rounded-lg p-2.5 text-xs outline-none focus:border-[#2e000a]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold text-[#534344] uppercase tracking-widest">Base Rate (INR)</label>
                <input 
                  type="number" 
                  value={newPkgPrice}
                  onChange={(e) => setNewPkgPrice(Number(e.target.value))}
                  className="w-full bg-white border border-[#d9c1c2] rounded-lg p-2.5 text-xs outline-none focus:border-[#2e000a]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold text-[#534344] uppercase tracking-widest">Primary Inclusion</label>
                <input 
                  type="text" 
                  value={newInclusionText}
                  onChange={(e) => setNewInclusionText(e.target.value)}
                  placeholder="e.g. 5 Starter Counters, Premium Crockery"
                  className="w-full bg-white border border-[#d9c1c2] rounded-lg p-2.5 text-xs outline-none focus:border-[#2e000a]"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button 
                  type="submit"
                  className="flex-1 bg-[#2e000a] text-white py-2 rounded text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Create Package
                </button>
                <button 
                  type="button" 
                  onClick={() => setIsAddingPkg(false)}
                  className="flex-1 border border-[#d9c1c2] text-[#534344] py-2 rounded text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Packages List */}
          <div className="space-y-4">
            {packages.map((pkg) => (
              <div key={pkg.id} className="bg-white rounded-xl border border-[#d9c1c2] p-5 shadow-2xs">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-serif text-lg font-bold text-[#2e000a]">{pkg.name}</h4>
                  <p className="font-bold text-[#7a580f] text-sm">₹{pkg.price.toLocaleString('en-IN')}</p>
                </div>
                <ul className="space-y-1.5 pl-4 list-disc text-xs text-[#534344] font-semibold leading-relaxed">
                  {pkg.inclusions.map((inc, i) => (
                    <li key={i}>{inc}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
