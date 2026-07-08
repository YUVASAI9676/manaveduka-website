import React from 'react';
import { X, RefreshCw, Heart, Calendar, CreditCard, HelpCircle, Settings, ShieldCheck } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeRole: 'client' | 'vendor';
  onSwitchRole: () => void;
  onNavigate: (view: 'explore' | 'client-dashboard' | 'vendor-dashboard' | 'vendor-landing') => void;
}

export default function Sidebar({ isOpen, onClose, activeRole, onSwitchRole, onNavigate }: SidebarProps) {
  return (
    <>
      {/* Overlay backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-xs transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Drawer Panel */}
      <div 
        className={`fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-[#fcf9f8] border-r border-[#d9c1c2] z-[70] shadow-2xl transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-[#d9c1c2]/40 flex justify-between items-center bg-[#fcf9f8]">
          <h2 className="font-serif text-2xl italic font-bold text-[#2e000a]">ManaVeduka</h2>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#f0eded] text-[#534344] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User profile */}
        <div className="p-6 border-b border-[#d9c1c2]/40 flex flex-col items-center text-center gap-3 bg-[#f6f3f2]/50">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#7a580f] shadow-md">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEEVVa3ld5Fh6nc1hYioK7ZZp76BlYuY6MSd695T0Lnz7kFtdMc6Vnbdkr4v4AEBm0vcLVwZpkBdgRoTlORPlQKfUIbwPtD2qfMj8CLwPbI6VKgSNtyTO2oR4n41XkRaisQmbqUiAm7YgXFzVu4UvM0DrN7cuRUVW-uZajyDWTfM9_N3iN0cOHgRaLB5cgonXNbSBAisFwAtRDJfGcmmJnUodGPPUYwrpvggw_9N78PhGt_lMylwgoSQ" 
              alt="Ananya Rao" 
            />
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold text-[#2e000a]">Ananya Rao</h4>
            <p className="text-xs text-[#534344] font-medium uppercase tracking-wider">
              {activeRole === 'client' ? 'Wedding Planner' : 'Premium Vendor'}
            </p>
            <div className="mt-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#ffd07d]/20 text-[#7a580f] text-[10px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3 h-3 text-[#7a580f]" />
              Premium Member
            </div>
          </div>
        </div>

        {/* Navigation Options */}
        <nav className="p-4 flex-1 flex flex-col gap-1 overflow-y-auto">
          {/* Switch Role Option */}
          <button
            onClick={() => {
              onSwitchRole();
              onClose();
            }}
            className="flex items-center gap-4 w-full text-left p-4 rounded-xl hover:bg-[#f0eded] text-[#2e000a] font-semibold transition-all group"
          >
            <div className="p-2 rounded-lg bg-[#ffd9dd]/30 text-[#2e000a] group-hover:bg-[#ffd9dd]/50 transition-colors">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold">Switch Account Mode</p>
              <p className="text-xs text-[#534344] font-normal">
                {activeRole === 'client' ? 'Switch to Vendor Profile' : 'Switch to Client Profile'}
              </p>
            </div>
          </button>

          <div className="h-px bg-[#d9c1c2]/30 my-2" />

          {/* Regular menu items */}
          <button
            onClick={() => {
              if (activeRole === 'client') {
                onNavigate('explore');
              } else {
                onNavigate('vendor-dashboard');
              }
              onClose();
            }}
            className="flex items-center gap-4 w-full text-left p-3.5 rounded-xl text-[#534344] hover:bg-[#f0eded] hover:text-[#2e000a] font-medium text-sm transition-all"
          >
            <Calendar className="w-5 h-5 text-[#534344]/80" />
            <span>{activeRole === 'client' ? 'Explore Vendors' : 'My Listings & Schedule'}</span>
          </button>

          <button
            onClick={() => {
              if (activeRole === 'client') {
                onNavigate('client-dashboard');
              } else {
                onNavigate('vendor-dashboard');
              }
              onClose();
            }}
            className="flex items-center gap-4 w-full text-left p-3.5 rounded-xl text-[#534344] hover:bg-[#f0eded] hover:text-[#2e000a] font-medium text-sm transition-all"
          >
            <Heart className="w-5 h-5 text-[#534344]/80" />
            <span>{activeRole === 'client' ? 'My Shortlist' : 'Client Enquiries'}</span>
          </button>

          <button
            onClick={() => {
              alert('Payment Methods loaded securely.');
              onClose();
            }}
            className="flex items-center gap-4 w-full text-left p-3.5 rounded-xl text-[#534344] hover:bg-[#f0eded] hover:text-[#2e000a] font-medium text-sm transition-all"
          >
            <CreditCard className="w-5 h-5 text-[#534344]/80" />
            <span>Payment History & Methods</span>
          </button>

          <button
            onClick={() => {
              alert('Redirecting to 24/7 Premium Wedding Help Center.');
              onClose();
            }}
            className="flex items-center gap-4 w-full text-left p-3.5 rounded-xl text-[#534344] hover:bg-[#f0eded] hover:text-[#2e000a] font-medium text-sm transition-all"
          >
            <HelpCircle className="w-5 h-5 text-[#534344]/80" />
            <span>Support & Help Center</span>
          </button>

          <button
            onClick={() => {
              alert('Account and notification settings.');
              onClose();
            }}
            className="flex items-center gap-4 w-full text-left p-3.5 rounded-xl text-[#534344] hover:bg-[#f0eded] hover:text-[#2e000a] font-medium text-sm transition-all"
          >
            <Settings className="w-5 h-5 text-[#534344]/80" />
            <span>Account Settings</span>
          </button>
        </nav>

        {/* Drawer Footer */}
        <div className="p-6 border-t border-[#d9c1c2]/40 bg-[#f6f3f2]/30 text-center">
          <p className="text-[11px] text-[#534344]/70 font-medium">© 2026 ManaVeduka Weddings. All rights reserved.</p>
        </div>
      </div>
    </>
  );
}
