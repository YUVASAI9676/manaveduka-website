import React from 'react';
import { Menu, ArrowLeft, Share2, Heart, HelpCircle } from 'lucide-react';
import { ViewScreen } from '../types';

interface HeaderProps {
  currentView: ViewScreen;
  onBack?: () => void;
  onOpenMenu: () => void;
  onOpenAuth: () => void;
  isFavorited?: boolean;
  onToggleFavorite?: () => void;
  onShare?: () => void;
}

export default function Header({ 
  currentView, 
  onBack, 
  onOpenMenu, 
  onOpenAuth,
  isFavorited = false,
  onToggleFavorite,
  onShare 
}: HeaderProps) {
  // Check if it's a detail screen or multi-step wizard
  const isDetailView = currentView === 'vendor-detail';
  const isWizardView = currentView === 'vendor-registration';
  const isAuthView = currentView === 'auth-client' || currentView === 'auth-vendor';

  if (isAuthView) {
    return null; // Auth pages have their own elegant branding layouts
  }

  return (
    <header className="bg-[#fcf9f8] w-full sticky top-0 z-50 border-b border-[#d9c1c2] flex items-center justify-between px-5 py-4 shadow-xs">
      <div className="flex items-center gap-4">
        {/* Left Icon: Either Back Arrow or Menu trigger */}
        {isDetailView || isWizardView ? (
          <button 
            onClick={onBack}
            className="p-1 rounded-full hover:bg-[#f0eded] text-[#2e000a] transition-all active:scale-95 cursor-pointer"
            aria-label="Go back"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        ) : (
          <button 
            onClick={onOpenMenu}
            className="p-1 rounded-full hover:bg-[#f0eded] text-[#2e000a] transition-all active:scale-95 cursor-pointer"
            aria-label="Open menu drawer"
          >
            <Menu className="w-6 h-6" />
          </button>
        )}

        {/* Brand Name / Title */}
        <h1 
          onClick={onBack}
          className="font-serif text-3xl font-bold text-[#2e000a] italic leading-none cursor-pointer tracking-tight hover:opacity-90 active:scale-98 transition-all"
        >
          ManaVeduka
        </h1>
      </div>

      {/* Right Side Controls */}
      <div className="flex items-center gap-3">
        {isDetailView ? (
          <>
            <button 
              onClick={onShare}
              className="p-2 rounded-full hover:bg-[#f0eded] text-[#534344] transition-all active:scale-95 cursor-pointer"
              aria-label="Share vendor"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button 
              onClick={onToggleFavorite}
              className="p-2 rounded-full hover:bg-[#f0eded] text-[#2e000a] transition-all active:scale-95 cursor-pointer"
              aria-label="Toggle shortlist"
            >
              <Heart className={`w-5 h-5 ${isFavorited ? 'fill-[#2e000a] text-[#2e000a]' : 'text-[#534344]'}`} />
            </button>
          </>
        ) : isWizardView ? (
          <button 
            onClick={() => alert('Need Help? Reach our Vendor Success team at 1800-MANAVEDUKA.')}
            className="p-2 rounded-full hover:bg-[#f0eded] text-[#2e000a] transition-all active:scale-95 cursor-pointer"
            aria-label="Get help"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
        ) : (
          /* Default: User profile avatar */
          <div 
            onClick={onOpenAuth}
            className="w-10 h-10 rounded-full overflow-hidden border border-[#d9c1c2] cursor-pointer hover:border-[#2e000a] active:opacity-80 transition-all shadow-xs"
          >
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBljrJRPF19XipzQ9q8Te2lQ7cA2qm9e8Tp6O84gNkk0AXJUESR2UqpCIdvUmnEdAywAgnfUzNOgaMl0YiSWFt48YRF6KbMea-GivIJ7pPDAKtRWY_DGweDfeoEKJ4ev6CVxsYb4WngCmitsl_O39uJluTLIC2ldKgWANMmZCcl4wVH2eUxC5g87eEdLUMEG-BxmIBg2_1vLIRGBs3rf7FjQsNoW22AwjMU1_5umOI56VIwWG12P1C-VA" 
              alt="Premium User Avatar" 
            />
          </div>
        )}
      </div>
    </header>
  );
}
