import React, { useState } from 'react';
import { 
  Compass, Calendar, Heart, MessageSquare, TrendingUp, Sparkles, User, RefreshCw, Award 
} from 'lucide-react';

import { 
  Vendor, Booking, Payment, Enquiry, ViewScreen, Package 
} from './types';

import { 
  INITIAL_VENDORS, INITIAL_BOOKINGS, INITIAL_PAYMENTS, INITIAL_ENQUIRIES 
} from './data';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ClientExplore from './components/ClientExplore';
import VendorDetail from './components/VendorDetail';
import ClientDashboard from './components/ClientDashboard';
import VendorLanding from './components/VendorLanding';
import VendorRegistration from './components/VendorRegistration';
import VendorDashboardView from './components/VendorDashboardView';
import AuthPage from './components/AuthPage';

import { 
  PersonalPlannerModal, QuickBookModal, EnquiryModal 
} from './components/Modals';

export default function App() {
  // Navigation States
  const [currentView, setCurrentView] = useState<ViewScreen>('explore');
  const [activeRole, setActiveRole] = useState<'client' | 'vendor'>('client');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Core Data States
  const [vendors, setVendors] = useState<Vendor[]>(INITIAL_VENDORS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [payments, setPayments] = useState<Payment[]>(INITIAL_PAYMENTS);
  const [enquiries, setEnquiries] = useState<Enquiry[]>(INITIAL_ENQUIRIES);
  const [shortlistedIds, setShortlistedIds] = useState<string[]>(['royal-flavors-catering']);

  // Selection & Modal States
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [isPlannerModalOpen, setIsPlannerModalOpen] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);

  // Registered Vendor Data
  const [registeredVendor, setRegisteredVendor] = useState<{
    name: string;
    category: string;
    location: string;
    about: string;
    packages: Package[];
  } | null>(null);

  // Toggle Shortlist Handlers
  const handleToggleShortlist = (id: string) => {
    if (shortlistedIds.includes(id)) {
      setShortlistedIds(shortlistedIds.filter(item => item !== id));
    } else {
      setShortlistedIds([...shortlistedIds, id]);
    }
  };

  // Switch Role Handler
  const handleSwitchRole = () => {
    if (activeRole === 'client') {
      setActiveRole('vendor');
      if (registeredVendor) {
        setCurrentView('vendor-dashboard');
      } else {
        setCurrentView('vendor-landing');
      }
    } else {
      setActiveRole('client');
      setCurrentView('explore');
    }
  };

  // View Navigation inside the Sidebar drawer
  const handleSidebarNavigate = (view: 'explore' | 'client-dashboard' | 'vendor-dashboard' | 'vendor-landing') => {
    if (view === 'vendor-dashboard') {
      if (registeredVendor) {
        setCurrentView('vendor-dashboard');
      } else {
        setCurrentView('vendor-landing');
      }
    } else {
      setCurrentView(view);
    }
  };

  // Start Quick Booking Modal
  const handleSelectPackageForBooking = (pkg: Package) => {
    setSelectedPackage(pkg);
    setIsBookModalOpen(true);
  };

  // Submit Booking Reservation handler
  const handleConfirmBooking = (details: { date: string; time: string; location: string }) => {
    if (!selectedPackage || !selectedVendor) return;

    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      vendorId: selectedVendor.id,
      vendorName: selectedVendor.name,
      vendorCategory: selectedVendor.category,
      image: selectedVendor.image,
      date: details.date,
      time: details.time,
      location: details.location,
      status: 'confirmed'
    };

    setBookings([newBooking, ...bookings]);

    // Also add a mock payment transaction to match dashboard history perfectly
    const newPayment: Payment = {
      id: `pay-${Date.now().toString().slice(-4)}`,
      description: `${selectedVendor.name} - ${selectedPackage.name}`,
      date: details.date,
      amount: `₹${selectedPackage.price.toLocaleString('en-IN')}`,
      status: 'success'
    };
    setPayments([newPayment, ...payments]);
  };

  // Send enquiry message handler
  const handleSendEnquiry = (details: { clientName: string; message: string }) => {
    if (!selectedVendor) return;

    const newEnquiry: Enquiry = {
      id: `enq-${Date.now().toString().slice(-4)}`,
      clientName: details.clientName,
      category: selectedVendor.category,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'urgent'
    };

    setEnquiries([newEnquiry, ...enquiries]);
  };

  // Vendor registration wizard completion handler
  const handleCompleteRegistration = (vendorData: {
    name: string;
    category: any;
    location: string;
    about: string;
    packages: Package[];
  }) => {
    setRegisteredVendor(vendorData);

    // Add new vendor listing to the marketplace list dynamically!
    const newMarketVendor: Vendor = {
      id: `vendor-${Date.now()}`,
      name: vendorData.name,
      category: vendorData.category,
      rating: 5.0,
      reviewsCount: 0,
      location: vendorData.location,
      priceValue: vendorData.packages[0]?.price || 15000,
      priceUnit: vendorData.category === 'Catering' ? '/ plate' : '/ per day',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqMtby7q_PqTBmCYZwHR38OhsfS1fTXcUMCcKioTR8ffOhzQkDBF8FJWYNfUqSLx3Xci74CMBAnFYg_LBL34M8hnUUP7PYzRUlzaLlzXEalxZP7KQ5SwrhybkRDGWobAjSHa327XLs6sajcVuEHvg_dLpBZE3kPgui7pf8iYKq0IlcVmQWHFe0UmGJoqXr4us-Zhm1qymyZ8hkwei_EOECq6mGaOMXJIkgHboWb02jbjoHJGMhtbxEvQ',
      images: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBqMtby7q_PqTBmCYZwHR38OhsfS1fTXcUMCcKioTR8ffOhzQkDBF8FJWYNfUqSLx3Xci74CMBAnFYg_LBL34M8hnUUP7PYzRUlzaLlzXEalxZP7KQ5SwrhybkRDGWobAjSHa327XLs6sajcVuEHvg_dLpBZE3kPgui7pf8iYKq0IlcVmQWHFe0UmGJoqXr4us-Zhm1qymyZ8hkwei_EOECq6mGaOMXJIkgHboWb02jbjoHJGMhtbxEvQ'
      ],
      about: vendorData.about,
      tags: ['Verified Partner', 'Newly Launched', 'Premium Quality'],
      packages: vendorData.packages,
      reviews: []
    };

    setVendors([newMarketVendor, ...vendors]);
    setCurrentView('vendor-dashboard');
    alert(`Congratulations! your listing "${vendorData.name}" has been launched successfully.`);
  };

  const handleAddPackage = (pkg: Package) => {
    if (registeredVendor) {
      const updatedPkgs = [...registeredVendor.packages, pkg];
      setRegisteredVendor({
        ...registeredVendor,
        packages: updatedPkgs
      });
      alert('Package added to your active list successfully.');
    }
  };

  const handleRespondToEnquiry = (id: string) => {
    setEnquiries(enquiries.map(enq => enq.id === id ? { ...enq, status: 'responded' } : enq));
    alert('Custom menu quote generated & delivered securely to couple inbox.');
  };

  return (
    <div className="bg-[#fcf9f8] min-h-screen text-[#1c1b1b] font-sans antialiased flex flex-col justify-between">
      
      {/* Drawer Sidebar Component */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)}
        activeRole={activeRole}
        onSwitchRole={handleSwitchRole}
        onNavigate={handleSidebarNavigate}
      />

      {/* Top Navbar */}
      <Header 
        currentView={currentView}
        onBack={() => {
          if (currentView === 'vendor-detail') {
            setCurrentView('explore');
          } else if (currentView === 'vendor-registration') {
            setCurrentView('vendor-landing');
          } else {
            setCurrentView('explore');
          }
        }}
        onOpenMenu={() => setIsSidebarOpen(true)}
        onOpenAuth={() => setCurrentView('auth-client')}
        isFavorited={selectedVendor ? shortlistedIds.includes(selectedVendor.id) : false}
        onToggleFavorite={() => selectedVendor && handleToggleShortlist(selectedVendor.id)}
        onShare={() => alert('Link copied to clipboard!')}
      />

      {/* Primary Screens Routing */}
      <div className="flex-grow">
        {currentView === 'explore' && (
          <ClientExplore 
            vendors={vendors}
            onSelectVendor={(vendor) => {
              setSelectedVendor(vendor);
              setCurrentView('vendor-detail');
            }}
            onOpenPlannerModal={() => setIsPlannerModalOpen(true)}
            shortlistedIds={shortlistedIds}
            onToggleShortlist={handleToggleShortlist}
          />
        )}

        {currentView === 'vendor-detail' && selectedVendor && (
          <VendorDetail 
            vendor={selectedVendor}
            onBack={() => setCurrentView('explore')}
            onBook={handleSelectPackageForBooking}
            onSendEnquiry={() => setIsEnquiryModalOpen(true)}
            isFavorited={shortlistedIds.includes(selectedVendor.id)}
            onToggleFavorite={() => handleToggleShortlist(selectedVendor.id)}
          />
        )}

        {currentView === 'client-dashboard' && (
          <ClientDashboard 
            bookings={bookings}
            payments={payments}
            shortlistedVendors={vendors.filter(v => shortlistedIds.includes(v.id))}
            onToggleShortlist={handleToggleShortlist}
            onNavigateToVendor={(v) => {
              setSelectedVendor(v);
              setCurrentView('vendor-detail');
            }}
          />
        )}

        {currentView === 'vendor-landing' && (
          <VendorLanding 
            onStartRegistration={() => setCurrentView('vendor-registration')}
            onVendorSignIn={() => setCurrentView('auth-vendor')}
          />
        )}

        {currentView === 'vendor-registration' && (
          <VendorRegistration 
            onBackToLanding={() => setCurrentView('vendor-landing')}
            onCompleteRegistration={handleCompleteRegistration}
          />
        )}

        {currentView === 'vendor-dashboard' && (
          <VendorDashboardView 
            vendorName={registeredVendor?.name || 'Royal Saffron Catering'}
            vendorCategory={registeredVendor?.category || 'Catering'}
            enquiries={enquiries}
            packages={registeredVendor?.packages || vendors.find(v => v.id === 'royal-saffron-catering')?.packages || []}
            onAddPackage={handleAddPackage}
            onRespondToEnquiry={handleRespondToEnquiry}
          />
        )}

        {(currentView === 'auth-client' || currentView === 'auth-vendor') && (
          <AuthPage 
            initialRole={currentView === 'auth-vendor' ? 'vendor' : 'client'}
            onBack={() => setCurrentView('explore')}
            onSuccess={(userData) => {
              alert(`Welcome, ${userData.name}! Login successful.`);
              if (userData.role === 'vendor') {
                setActiveRole('vendor');
                if (registeredVendor) {
                  setCurrentView('vendor-dashboard');
                } else {
                  setCurrentView('vendor-landing');
                }
              } else {
                setActiveRole('client');
                setCurrentView('explore');
              }
            }}
          />
        )}
      </div>

      {/* Bottom Navigation Drawer Bar */}
      {['explore', 'client-dashboard', 'vendor-dashboard'].includes(currentView) && (
        <nav className="fixed bottom-0 left-0 w-full bg-[#fcf9f8]/95 border-t border-[#d9c1c2] py-3.5 px-6 z-40 flex justify-around items-center shadow-lg backdrop-blur-md">
          {activeRole === 'client' ? (
            /* Client Bottom bar options */
            <>
              <button 
                onClick={() => setCurrentView('explore')}
                className={`flex flex-col items-center gap-1.5 cursor-pointer transition-transform duration-300 active:scale-90 ${
                  currentView === 'explore' ? 'text-[#2e000a]' : 'text-[#867274]'
                }`}
              >
                <Compass className="w-6 h-6 shrink-0" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Explore</span>
              </button>

              <button 
                onClick={() => setCurrentView('client-dashboard')}
                className={`flex flex-col items-center gap-1.5 cursor-pointer transition-transform duration-300 active:scale-90 ${
                  currentView === 'client-dashboard' ? 'text-[#2e000a]' : 'text-[#867274]'
                }`}
              >
                <Calendar className="w-6 h-6 shrink-0" />
                <span className="text-[10px] font-bold uppercase tracking-wider">My Planner</span>
              </button>
            </>
          ) : (
            /* Vendor Bottom bar options */
            <>
              <button 
                onClick={() => setCurrentView('vendor-dashboard')}
                className={`flex flex-col items-center gap-1.5 cursor-pointer transition-transform duration-300 active:scale-90 ${
                  currentView === 'vendor-dashboard' ? 'text-[#2e000a]' : 'text-[#867274]'
                }`}
              >
                <TrendingUp className="w-6 h-6 shrink-0" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Overview</span>
              </button>

              <button 
                onClick={handleSwitchRole}
                className="flex flex-col items-center gap-1.5 text-[#867274] hover:text-[#2e000a] cursor-pointer transition-transform duration-300 active:scale-90"
              >
                <RefreshCw className="w-6 h-6 shrink-0" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Client View</span>
              </button>
            </>
          )}
        </nav>
      )}

      {/* Interactive Overlay Dialog Modals */}
      <PersonalPlannerModal 
        isOpen={isPlannerModalOpen}
        onClose={() => setIsPlannerModalOpen(false)}
        onSubmit={(details) => {
          console.log('Premium planner details logged:', details);
        }}
      />

      <QuickBookModal 
        isOpen={isBookModalOpen}
        vendor={selectedVendor}
        selectedPackage={selectedPackage}
        onClose={() => {
          setIsBookModalOpen(false);
          setSelectedPackage(null);
        }}
        onSubmit={handleConfirmBooking}
      />

      <EnquiryModal 
        isOpen={isEnquiryModalOpen}
        vendor={selectedVendor}
        onClose={() => setIsEnquiryModalOpen(false)}
        onSubmit={handleSendEnquiry}
      />

    </div>
  );
}
