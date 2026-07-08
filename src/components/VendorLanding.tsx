import React from 'react';
import { Award, Users, Calendar, ArrowRight, Star, Sparkle } from 'lucide-react';

interface VendorLandingProps {
  onStartRegistration: () => void;
  onVendorSignIn: () => void;
}

export default function VendorLanding({ onStartRegistration, onVendorSignIn }: VendorLandingProps) {
  return (
    <div className="bg-[#fcf9f8] min-h-screen text-[#1c1b1b] animate-fade-in relative">
      {/* Background Subtle Decorative Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffd9dd_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      {/* Main Container */}
      <main className="relative max-w-5xl mx-auto px-5 pt-12 pb-24 flex flex-col md:flex-row md:items-center md:gap-12 min-h-[calc(100vh-80px)]">
        {/* Left Side Content Column */}
        <section className="relative z-10 w-full md:w-3/5 flex flex-col items-start gap-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#ffd07d]/20 text-[#7a580f] rounded-full shadow-2xs border border-[#ffd07d]/35">
            <Award className="w-4 h-4 text-[#7a580f]" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Vendor Partner Program</span>
          </div>

          <div className="max-w-xl">
            <h1 className="font-serif text-4xl font-bold text-[#2e000a] leading-tight md:text-5xl">
              Grow Your Business <br />with <span className="text-[#7a580f] italic font-serif font-normal">ManaVeduka</span>
            </h1>
            <p className="mt-5 text-sm text-[#534344] leading-relaxed font-medium">
              Join India's most curated wedding marketplace. Showcase your craftsmanship to premium clients, streamline your bookings, and manage your entire event calendar from one elegant dashboard.
            </p>
          </div>

          {/* Value Propositions Bento Grid */}
          <div className="grid grid-cols-1 gap-4 w-full max-w-xl">
            <div className="flex items-start gap-4 p-4 rounded-xl border border-[#d9c1c2] bg-[#f6f3f2]/40 hover:bg-[#f6f3f2]/80 transition-colors shadow-2xs">
              <div className="bg-[#4d0e1d] p-3 rounded-lg text-white shadow-2xs">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#2e000a] uppercase tracking-wider">Premium Reach</h3>
                <p className="text-[11px] text-[#534344] font-medium mt-1">Connect with couples looking for high-end wedding services.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl border border-[#d9c1c2] bg-[#f6f3f2]/40 hover:bg-[#f6f3f2]/80 transition-colors shadow-2xs">
              <div className="bg-[#4d0e1d] p-3 rounded-lg text-white shadow-2xs">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#2e000a] uppercase tracking-wider">Easy Management</h3>
                <p className="text-[11px] text-[#534344] font-medium mt-1">Real-time scheduling and intuitive booking workflows.</p>
              </div>
            </div>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2 w-full sm:w-auto">
            <button 
              onClick={onStartRegistration}
              className="w-full sm:w-auto px-8 py-4 bg-[#2e000a] text-white font-bold text-xs uppercase tracking-widest rounded-lg hover:bg-[#2e000a]/90 hover:shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Get Started Now
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide py-2">
              <span className="text-[#534344]">Already a partner?</span>
              <button 
                onClick={onVendorSignIn}
                className="text-[#2e000a] underline decoration-[#7a580f] decoration-2 underline-offset-4 hover:text-[#7a580f] cursor-pointer"
              >
                Sign In
              </button>
            </div>
          </div>
        </section>

        {/* Right Side Visual Panel */}
        <section className="relative w-full md:w-2/5 h-[350px] md:h-[480px] rounded-2xl overflow-hidden shadow-md mt-10 md:mt-0 border border-[#d9c1c2]">
          <div className="absolute inset-0 bg-gradient-to-t from-[#2e000a]/75 via-transparent to-[#2e000a]/10 z-10" />
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB14GzDsmWDWLdTH_5P6Xo9QMqFWjv8dcM1NQrK2vlpXoSQeFcu01Ght5i8OWvhVcdq7WhUK134Ns7G_zA2MpiLJ8E5LEjmEg5C3ElcflFpMcGYYOsaL-CUU3syFKjLPYpixHw9mOmlJVnfm1SKZj1ADot8p-SMcd_IMlXhQEGIOosmTlfhz7tUs6L5X2hQxGUwbhncVEHXnrjEHimTlvrxH7i4hT-cX1WxbFI6dwWQkzsymCVBbbzUGA" 
            alt="Luxurious wedding setup" 
          />

          {/* Testimonial card overlaid at the bottom */}
          <div className="absolute bottom-6 left-6 right-6 z-20 p-5 bg-white/95 backdrop-blur-xs shadow-xl rounded-xl max-w-xs border border-[#d9c1c2]/50 animate-bounce-slow">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-[#eae7e7] border border-[#d9c1c2]">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCw6hZ3IRiVP4fqVXaRQOgFs4kQuj0HHAIhKKY8OWuCiHHW-94rklYlNNeunVk77dkzNCkbxNS_AZmXp_FJSrOwEQ2EwSUQXnNZj52JlkjK_WHMTKDV1y9LH3oxqZpefF85vxdi51ZXT3COCCrYJiXdXxOhdSPigsE6aK8B4sH9lTJULxH91v4c0Dok_q1oXyQpm8Yu1NtEK-H18B1PQPm4_1P8w_NBiVZE5Y-yTYlAxdG4R3ejOPqz0A" 
                  alt="Ananya Sharma Testimonial" 
                />
              </div>
              <div>
                <p className="text-xs font-bold text-[#1c1b1b]">Ananya Sharma</p>
                <p className="text-[10px] text-[#534344] italic">Grand Events Co.</p>
              </div>
            </div>

            <p className="text-[11px] text-[#1c1b1b] font-medium leading-relaxed">
              "Since joining ManaVeduka, my inquiries have tripled and the quality of clients is exceptional."
            </p>

            <div className="mt-2.5 flex gap-0.5 text-[#7a580f]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-[#7a580f] text-[#7a580f]" />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer Decoration */}
      <footer className="relative py-12 flex flex-col items-center justify-center bg-[#fcf9f8] border-t border-[#d9c1c2]/30 mt-auto text-center px-5">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-[1px] w-12 bg-[#d9c1c2]"></div>
          <Sparkle className="w-4 h-4 text-[#7a580f] shrink-0" />
          <div className="h-[1px] w-12 bg-[#d9c1c2]"></div>
        </div>
        <p className="text-[11px] text-[#534344]/80 font-bold uppercase tracking-widest">© 2026 ManaVeduka Vendors. All rights reserved.</p>
      </footer>
    </div>
  );
}
