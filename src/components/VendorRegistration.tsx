import React, { useState } from 'react';
import { 
  Building, Utensils, Camera, Sparkles, Music, Smile, 
  ArrowLeft, ArrowRight, HelpCircle, MapPin, Upload, 
  Plus, Trash, ShieldCheck, Award, Info 
} from 'lucide-react';
import { Category, Package } from '../types';

interface VendorRegistrationProps {
  onBackToLanding: () => void;
  onCompleteRegistration: (vendorData: {
    name: string;
    category: Category;
    location: string;
    about: string;
    packages: Package[];
  }) => void;
}

export default function VendorRegistration({ onBackToLanding, onCompleteRegistration }: VendorRegistrationProps) {
  const [step, setStep] = useState(1);

  // Form states
  const [businessName, setBusinessName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [city, setCity] = useState('Hyderabad, Telangana');
  const [primaryService, setPrimaryService] = useState<Category | null>(null);

  // Step 2 state
  const [aboutBusiness, setAboutBusiness] = useState('');
  const [imagesUploaded, setImagesUploaded] = useState<string[]>([]);

  // Step 3 state
  const [packageName, setPackageName] = useState('Basic Starter Package');
  const [inclusions, setInclusions] = useState<string[]>([
    'Welcome Drinks & Starter Snacks',
    'High Resolution Digital Photo Gallery'
  ]);
  const [newInclusion, setNewInclusion] = useState('');
  const [packagePrice, setPackagePrice] = useState(45000);

  // Categories definition
  const serviceCategories: { name: Category; icon: React.ReactNode }[] = [
    { name: 'Halls', icon: <Building className="w-5 h-5" /> },
    { name: 'Catering', icon: <Utensils className="w-5 h-5" /> },
    { name: 'Photography', icon: <Camera className="w-5 h-5" /> },
    { name: 'Decoration', icon: <Sparkles className="w-5 h-5" /> },
    { name: 'Makeup Art', icon: <Smile className="w-5 h-5" /> },
    { name: 'Music & Entertainment', icon: <Music className="w-5 h-5" /> }
  ];

  const handleAddInclusion = () => {
    if (newInclusion.trim()) {
      setInclusions([...inclusions, newInclusion.trim()]);
      setNewInclusion('');
    }
  };

  const handleRemoveInclusion = (index: number) => {
    setInclusions(inclusions.filter((_, i) => i !== index));
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!businessName.trim()) {
        alert('Please specify your Business Name.');
        return;
      }
      if (!primaryService) {
        alert('Please select a Primary Service category.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (aboutBusiness.trim().length < 50) {
        alert('Please write at least 50 characters about your business to attract premium wedding planners.');
        return;
      }
      setStep(3);
    } else if (step === 3) {
      if (!packageName.trim()) {
        alert('Please specify a name for your wedding package.');
        return;
      }
      if (packagePrice <= 0) {
        alert('Please specify a valid price for the package.');
        return;
      }
      // Go to final review/launch step
      setStep(4);
    }
  };

  const handlePrevStep = () => {
    if (step === 1) {
      onBackToLanding();
    } else {
      setStep(step - 1);
    }
  };

  const handleLaunch = () => {
    onCompleteRegistration({
      name: businessName,
      category: primaryService || 'Catering',
      location: city,
      about: aboutBusiness,
      packages: [
        {
          id: 'pkg-custom',
          name: packageName,
          price: packagePrice,
          inclusions: inclusions
        }
      ]
    });
  };

  const handleMockUpload = (slotIndex: number) => {
    // Add high-quality mock image URLs based on selected category to simulate image uploading beautifully!
    let mockUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqMtby7q_PqTBmCYZwHR38OhsfS1fTXcUMCcKioTR8ffOhzQkDBF8FJWYNfUqSLx3Xci74CMBAnFYg_LBL34M8hnUUP7PYzRUlzaLlzXEalxZP7KQ5SwrhybkRDGWobAjSHa327XLs6sajcVuEHvg_dLpBZE3kPgui7pf8iYKq0IlcVmQWHFe0UmGJoqXr4us-Zhm1qymyZ8hkwei_EOECq6mGaOMXJIkgHboWb02jbjoHJGMhtbxEvQ';
    
    if (primaryService === 'Halls') {
      mockUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFEMDsKzW3ITxqcJlhjpMvvj5y3OApSXd6x2xTgT5UgG7gn4_YXYTwPQpKNXOsO5oZBtkztLwJc-JJkWd4qxfMwNMtcrknvmsjRXDPUFSjF24n5DbyvGp8oO5-wVKDvJcYUiJ48tHOH23kB7Bd0JssYXjktFNpjlrvf5MawDkgH0YMI6GME6wDR4XagYlVtU3aFJj86vtw8EV0BSnn-UXasfsUdTB4xd0BGpo-KF33ql5jGe41-bEdBg';
    } else if (primaryService === 'Photography') {
      mockUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPc4XKNyxAHmO9iJ-yLiYZFAh_toT-y96P2HJQ6lALBUty6SZYEdBou9UvnrQbvTsY6kZ-yZPMyxUNxKSafsemlg92gDMcATIDfpilVJNjH5LXZcNExb1Vw88Si91S-sBtp_CpEXHlfT7ae2Ue_KjJPIJ8-TXxDU6yVvXnNdBMfQEFeNT4dspDd360P-gfddBgOUG2bToBG5OGygllsfZJKtg1y8JiBEWg-0qOnxJcp1nDmJCDcLsBAA';
    } else if (primaryService === 'Decoration') {
      mockUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuADajWycoZrlT1QJMwLwb0yvFLtbVmI7iZ5JYJEJbBux1GlIyAtTKDBTUtoo6ogexvXIEeCLd-AAj3QIAuKEZcIhpRETqmYx9c8ZqM9U_nG2_0UOSWMJwPwDFB9nbhMKCYn5iFwvahevDegWC6Mqc9JrMUg_H4sXHXPSDQx0J4T_JpszjEQ7Rl_PwAS-AGX_Egfn7SE16nJJomcBw4QelNBSCe3W3PyS9xvjOBX8MnrZC7iITMLbS6pvg';
    }

    if (!imagesUploaded.includes(mockUrl)) {
      setImagesUploaded([...imagesUploaded, mockUrl]);
    } else {
      alert('Photo already added to your signature carousel slot.');
    }
  };

  return (
    <div className="bg-[#fcf9f8] min-h-screen pb-32 animate-fade-in">
      {/* Header bar mimicking JSON config */}
      <header className="sticky top-0 z-50 bg-[#fcf9f8] border-b border-[#d9c1c2] flex justify-between items-center px-5 py-4 w-full h-16">
        <div className="flex items-center gap-4">
          <button 
            onClick={handlePrevStep}
            className="p-1 rounded-full hover:bg-[#f0eded] text-[#2e000a] transition-all cursor-pointer"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <span className="font-serif text-2xl font-bold text-[#2e000a] italic">ManaVeduka</span>
        </div>
        <button className="p-2 hover:bg-[#f0eded] rounded-full text-[#534344]">
          <HelpCircle className="w-5 h-5" />
        </button>
      </header>

      {/* Main Registration Area */}
      <main className="max-w-4xl mx-auto px-5 pt-8">
        
        {/* Unified Step Progress Header */}
        <div className="mb-10 max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold text-[#534344] uppercase tracking-widest">
              Step {step} of 4
            </span>
            <span className="text-xs font-bold text-[#2e000a] uppercase tracking-wider">
              {step === 1 && 'Business Details'}
              {step === 2 && 'Portfolio Gallery'}
              {step === 3 && 'Packages & Pricing'}
              {step === 4 && 'Launch Listing'}
            </span>
          </div>
          <div className="w-full h-1.5 bg-[#eae7e7] rounded-full overflow-hidden shadow-2xs">
            <div 
              className="h-full bg-gradient-to-r from-[#4d0e1d] to-[#944653] transition-all duration-500 ease-out" 
              style={{ width: `${step * 25}%` }}
            />
          </div>
        </div>

        {/* STEP 1: BUSINESS DETAILS */}
        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <h2 className="font-serif text-3xl font-bold text-[#2e000a]">Let's start with the basics</h2>
                <p className="text-xs text-[#534344] font-medium leading-relaxed">
                  Tell us about your brand. This information will be visible to potential wedding planners.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                {/* Business Name */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Business Name</label>
                  <input 
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Royal Marquee Services"
                    className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3.5 text-sm focus:border-[#2e000a] focus:ring-1 focus:ring-[#2e000a] transition-all outline-none"
                  />
                </div>

                {/* Contact number */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Contact Number</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#534344] border-r border-[#d9c1c2]/50 pr-2">+91</span>
                    <input 
                      type="tel"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder="98765 43210"
                      className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3.5 pl-14 text-sm focus:border-[#2e000a] focus:ring-1 focus:ring-[#2e000a] transition-all outline-none"
                    />
                  </div>
                </div>

                {/* City Location */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">City</label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#867274]" />
                    <input 
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Hyderabad, Telangana"
                      className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3.5 pl-10 text-sm focus:border-[#2e000a] focus:ring-1 focus:ring-[#2e000a] transition-all outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Category Select Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Select Primary Service</label>
                <p className="text-[11px] text-[#534344] font-medium leading-snug">Choose the category that best describes your primary wedding trade.</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {serviceCategories.map((sc) => {
                  const isActive = primaryService === sc.name;
                  return (
                    <div 
                      key={sc.name}
                      onClick={() => setPrimaryService(sc.name)}
                      className={`cursor-pointer p-5 rounded-xl border flex flex-col items-center gap-3 text-center transition-all duration-300 hover:bg-[#f6f3f2] active:scale-98 ${
                        isActive 
                          ? 'border-[#2e000a] bg-[#ffd9dd]/35 shadow-xs ring-1 ring-[#2e000a]' 
                          : 'border-[#d9c1c2] bg-white'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                        isActive ? 'bg-[#2e000a] text-white' : 'bg-[#f6f3f2] text-[#2e000a]'
                      }`}>
                        {sc.icon}
                      </div>
                      <span className="text-xs font-bold text-[#1c1b1b]">{sc.name}</span>
                    </div>
                  );
                })}
              </div>

              {/* Decorative Aesthetic Banner */}
              <div className="rounded-xl overflow-hidden h-40 relative shadow-sm border border-[#d9c1c2] mt-8">
                <div className="absolute inset-0 bg-gradient-to-t from-[#2e000a]/75 to-transparent z-10"></div>
                <div 
                  className="bg-cover bg-center w-full h-full transform transition-transform duration-700 hover:scale-105" 
                  style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBpuw7xNWhQt8xr-5U-XibaRFW6Newozjcyt6BF00GaiW6noXox_kkPAPuh_u5coraeAX4WYxW70KUkusXHU2rQdCh-ywMgnj2qpaV82uBLq3JImgUmqY-m4jJywsxYYlq5ZfQVciO8QpHfSBZjEkr1bb8MLe8Gm56qCevqxL_f656cL1Ct8VxWHVMdb65o-BoD4BKggt7QnBpbV7nCNmyQK8T1hj3c9NEmfgM_I_jfwt2beMVfuE7x8A')` }}
                />
                <div className="absolute bottom-4 left-5 z-20 text-white">
                  <p className="font-serif text-lg font-bold italic text-white leading-tight">Join the Elite Circle</p>
                  <p className="text-[10px] text-white/90 font-medium">Your business, showcased to thousands of couples.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: PORTFOLIO GALLERY */}
        {step === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Sidebar guide tips */}
            <aside className="md:col-span-4 order-2 md:order-1">
              <div className="bg-white/80 p-6 rounded-xl border border-[#d9c1c2]/60 backdrop-blur-md space-y-5">
                <h3 className="font-serif text-xl font-bold text-[#2e000a]">Portfolio Tips</h3>
                <p className="text-xs text-[#534344] font-medium leading-relaxed">
                  Your signature photos are the first thing couples look at. Professional lighting increases client contact rates by up to 60%.
                </p>

                <ul className="space-y-3.5">
                  <li className="flex gap-2.5 items-start">
                    <ShieldCheck className="w-4 h-4 text-[#7a580f] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-[#1c1b1b]">Use vibrant, natural sunlight</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <ShieldCheck className="w-4 h-4 text-[#7a580f] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-[#1c1b1b]">Showcase variety in wedding decor</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <ShieldCheck className="w-4 h-4 text-[#7a580f] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-[#1c1b1b]">Landscape (1920x1080) recommended</span>
                  </li>
                </ul>

                <div className="p-4 bg-[#ffd07d]/10 rounded-lg border border-[#ffd07d]/30">
                  <p className="text-[10px] text-[#7a580f] font-bold uppercase tracking-wider mb-1">Need Curation?</p>
                  <p className="text-xs text-[#534344] font-medium">Our catalog team helps curate photoshoots. <span className="text-[#2e000a] font-bold underline cursor-pointer">Learn more</span></p>
                </div>
              </div>
            </aside>

            {/* Upload form Panel */}
            <section className="md:col-span-8 order-1 md:order-2 space-y-8">
              <div className="space-y-1">
                <h2 className="font-serif text-3xl font-bold text-[#2e000a]">Build Your Gallery</h2>
                <p className="text-xs text-[#534344] font-medium">Showcase the magic of your craft with exquisite signature photos and a brand bio.</p>
              </div>

              {/* Photo upload zone */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-bold text-[#2e000a] uppercase tracking-widest">Signature Photos</h3>
                  <span className="text-xs text-[#534344] font-semibold">{imagesUploaded.length} / 6 Uploaded</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {/* Primary Slot */}
                  <div 
                    onClick={() => handleMockUpload(0)}
                    className="col-span-2 aspect-[16/9] rounded-xl border-2 border-dashed border-[#d9c1c2] bg-[#f6f3f2]/50 hover:bg-[#f6f3f2] hover:border-[#2e000a] transition-all flex flex-col items-center justify-center text-center p-4 cursor-pointer relative overflow-hidden group"
                  >
                    {imagesUploaded.length > 0 ? (
                      <img className="absolute inset-0 w-full h-full object-cover" src={imagesUploaded[0]} alt="Primary signature" />
                    ) : (
                      <div className="group-hover:scale-105 transition-transform flex flex-col items-center">
                        <Upload className="w-8 h-8 text-[#867274] mb-2" />
                        <p className="text-xs font-bold text-[#1c1b1b]">Add Primary Image</p>
                        <p className="text-[10px] text-[#867274] mt-1 italic">Appears first in explore search listings</p>
                      </div>
                    )}
                  </div>

                  {/* Rest grids */}
                  {Array.from({ length: 5 }).map((_, i) => {
                    const imgIndex = i + 1;
                    const hasImage = imagesUploaded.length > imgIndex;
                    return (
                      <div 
                        key={i}
                        onClick={() => handleMockUpload(imgIndex)}
                        className="aspect-square rounded-xl border-2 border-dashed border-[#d9c1c2] bg-[#f6f3f2]/50 hover:bg-[#f6f3f2] hover:border-[#2e000a] transition-all flex flex-col items-center justify-center cursor-pointer relative overflow-hidden group"
                      >
                        {hasImage ? (
                          <img className="absolute inset-0 w-full h-full object-cover" src={imagesUploaded[imgIndex]} alt="Signature slide" />
                        ) : (
                          <Plus className="w-6 h-6 text-[#867274] group-hover:scale-110 transition-transform" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bio textarea */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-[#2e000a] uppercase tracking-widest">About Your Business</label>
                  <span className="text-[10px] text-[#534344] font-medium">Min 50 characters</span>
                </div>
                <div className="relative">
                  <textarea 
                    value={aboutBusiness}
                    onChange={(e) => setAboutBusiness(e.target.value)}
                    rows={6}
                    placeholder="Describe your heritage, your special culinary recipes or styling skills, and what makes your custom service unique..."
                    className="w-full bg-white border border-[#d9c1c2] rounded-xl p-5 text-sm focus:border-[#2e000a] focus:ring-1 focus:ring-[#2e000a] outline-none transition-all placeholder-[#867274]/50"
                  />
                  <div className="absolute bottom-3 right-4 text-[10px] text-[#867274] font-bold">
                    {aboutBusiness.length} / 2000
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* STEP 3: PACKAGES & PRICING */}
        {step === 3 && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Form Column */}
            <div className="md:col-span-8 space-y-8">
              <div className="space-y-1">
                <h2 className="font-serif text-3xl font-bold text-[#2e000a]">Packages & Pricing</h2>
                <p className="text-xs text-[#534344] font-medium">Define your standard service configurations. Clean, upfront pricing builds bridal trust.</p>
              </div>

              {/* Package design container */}
              <div className="bg-white p-6 md:p-8 rounded-xl border border-[#d9c1c2] shadow-2xs space-y-6">
                {/* Package Name */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Package Name</label>
                  <input 
                    type="text"
                    value={packageName}
                    onChange={(e) => setPackageName(e.target.value)}
                    placeholder="e.g. Elegant Silver Wedding"
                    className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 text-sm focus:border-[#2e000a] focus:ring-1 focus:ring-[#2e000a] outline-none"
                  />
                </div>

                {/* What's Included */}
                <div className="space-y-3">
                  <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest flex justify-between">
                    What's Included?
                    <span className="text-[9px] font-normal lowercase italic text-[#867274]">List features that make this setup unique</span>
                  </label>

                  <div className="space-y-2">
                    {inclusions.map((inc, i) => (
                      <div key={i} className="flex gap-2 items-center">
                        <input 
                          type="text"
                          value={inc}
                          onChange={(e) => {
                            const newIncs = [...inclusions];
                            newIncs[i] = e.target.value;
                            setInclusions(newIncs);
                          }}
                          className="flex-grow bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 text-xs outline-none"
                        />
                        <button 
                          onClick={() => handleRemoveInclusion(i)}
                          className="p-1.5 text-red-700 hover:bg-[#ffd9dd] rounded-full transition-colors cursor-pointer"
                        >
                          <Trash className="w-4 h-4" />
                        </button>
                      </div>
                    ))}

                    <div className="flex gap-2">
                      <input 
                        type="text"
                        value={newInclusion}
                        onChange={(e) => setNewInclusion(e.target.value)}
                        placeholder="Add another feature element..."
                        className="flex-grow bg-[#fcf9f8]/40 border-2 border-dashed border-[#d9c1c2] rounded-lg p-3 text-xs outline-none focus:border-[#2e000a]"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddInclusion();
                          }
                        }}
                      />
                      <button 
                        onClick={handleAddInclusion}
                        className="p-2.5 bg-[#4d0e1d] text-white rounded-lg hover:bg-[#2e000a] transition-all cursor-pointer flex items-center justify-center shadow-xs"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-[#d9c1c2]/40" />

                {/* Price input */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-[#534344] uppercase tracking-widest">Base Rate (INR)</label>
                  <div className="relative max-w-xs">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-sm text-[#534344]">₹</span>
                    <input 
                      type="number"
                      value={packagePrice}
                      onChange={(e) => setPackagePrice(Number(e.target.value))}
                      className="w-full bg-[#fcf9f8] border border-[#d9c1c2] rounded-lg p-3 pl-8 text-lg font-serif font-bold text-[#2e000a] outline-none focus:border-[#2e000a]"
                    />
                  </div>
                </div>
              </div>

              {/* Add another package trigger placeholder */}
              <button 
                onClick={() => alert('Add multiple packages feature unlocked on verified profile launching.')}
                className="w-full border-2 border-dashed border-[#d9c1c2] hover:border-[#2e000a] hover:bg-[#f6f3f2]/40 transition-all rounded-xl py-8 flex flex-col items-center justify-center gap-2 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-[#ffd9dd] text-[#2e000a] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Plus className="w-5 h-5 font-bold" />
                </div>
                <span className="text-[10px] font-bold text-[#2e000a] uppercase tracking-widest">Add Another Service Package</span>
              </button>
            </div>

            {/* Sidebar pro tips */}
            <aside className="md:col-span-4 space-y-6">
              <div className="p-5 bg-[#ffd07d]/15 rounded-xl border border-[#ffd07d]/40 space-y-2">
                <div className="flex gap-2 items-center text-[#7a580f]">
                  <Award className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-bold uppercase tracking-wider">Pro Tip</span>
                </div>
                <p className="text-xs text-[#534344] font-medium leading-relaxed">
                  Couples are 3x more likely to initiate booking enquiries for packages with standard baseline prices rather than "Price on Request".
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3 items-start">
                  <ShieldCheck className="w-4 h-4 text-[#7a580f] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-[#1c1b1b]">Verified Pricing policy</h4>
                    <p className="text-[11px] text-[#534344] mt-0.5 font-medium leading-snug">Baseline rates must be honored for active seasonal requests.</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <Sparkles className="w-4 h-4 text-[#7a580f] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-[#1c1b1b]">Smart Match Planners</h4>
                    <p className="text-[11px] text-[#534344] mt-0.5 font-medium leading-snug">We boost premium packages directly to high-intent organizers.</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* STEP 4: READY TO LAUNCH REVIEW */}
        {step === 4 && (
          <div className="max-w-xl mx-auto text-center space-y-8 py-8 animate-scale-up">
            <div className="w-20 h-20 rounded-full bg-[#ffd07d]/20 text-[#7a580f] flex items-center justify-center mx-auto shadow-sm border border-[#ffd07d]/40">
              <Award className="w-10 h-10 animate-bounce" />
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-3xl font-bold text-[#2e000a]">You are Ready to Launch!</h2>
              <p className="text-sm text-[#534344] max-w-md mx-auto font-medium leading-relaxed">
                Your portfolio, service configurations, and wedding baseline rates look immaculate. Ready to showcase your craft to elite couples?
              </p>
            </div>

            {/* Summary details card */}
            <div className="bg-white rounded-xl border border-[#d9c1c2] p-6 text-left space-y-4 shadow-2xs">
              <div className="flex justify-between items-center pb-3 border-b border-[#d9c1c2]/30">
                <span className="text-xs font-bold text-[#867274] uppercase tracking-wider">Business Listing Profile</span>
                <span className="px-2.5 py-0.5 bg-[#ffd9dd] text-[#3e0313] text-[9px] font-bold rounded-full uppercase tracking-wider">
                  {primaryService}
                </span>
              </div>

              <div>
                <p className="text-xs font-bold text-[#534344] uppercase tracking-widest text-[9px]">Vendor name</p>
                <p className="font-serif text-xl font-bold text-[#2e000a] mt-0.5">{businessName}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-bold text-[#534344] uppercase tracking-widest text-[9px]">City base</p>
                  <p className="text-xs font-bold text-[#1c1b1b] mt-0.5">{city}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-[#534344] uppercase tracking-widest text-[9px]">Baseline package rate</p>
                  <p className="text-xs font-bold text-[#7a580f] mt-0.5">₹{packagePrice.toLocaleString('en-IN')}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-col gap-3">
              <button 
                onClick={handleLaunch}
                className="w-full bg-[#2e000a] hover:bg-[#2e000a]/90 text-white font-bold text-xs uppercase tracking-widest p-4 rounded-lg shadow-md active:scale-95 transition-all cursor-pointer"
              >
                Launch My Premium Listing
              </button>
              <button 
                onClick={() => setStep(3)}
                className="text-xs font-bold text-[#867274] hover:text-[#2e000a] uppercase tracking-widest underline underline-offset-4"
              >
                Review configuration packages
              </button>
            </div>
          </div>
        )}

        {/* Global form footer actions for steps 1-3 */}
        {step < 4 && (
          <div className="fixed bottom-0 left-0 w-full bg-[#fcf9f8] border-t border-[#d9c1c2] px-5 py-5 z-40">
            <div className="max-w-4xl mx-auto flex justify-between items-center">
              <button 
                onClick={handlePrevStep}
                className="px-5 py-2.5 font-bold text-xs text-[#2e000a] border border-[#2e000a] rounded-lg hover:bg-[#ffd9dd]/35 transition-colors uppercase tracking-wider flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                {step === 1 ? 'Exit Wizard' : 'Back'}
              </button>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => {
                    alert('Draft successfully saved to cloud vendor sync.');
                    onBackToLanding();
                  }}
                  className="hidden md:block px-5 py-2.5 text-xs font-bold text-[#534344] hover:underline uppercase tracking-wider"
                >
                  Save Draft
                </button>
                <button 
                  onClick={handleNextStep}
                  className="bg-[#2e000a] text-white px-7 py-3 rounded-lg font-bold text-xs uppercase tracking-widest shadow-md hover:bg-[#2e000a]/90 hover:shadow-lg active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
