import React, { useState } from 'react';
import { Shield, Lock, FileCheck, ArrowRight, Eye, EyeOff, BadgeCheck } from 'lucide-react';

const TradeHubMVP = () => {
  const [isNdaSigned, setIsNdaSigned] = useState(false);

  const listings = [
    {
      id: 1,
      industry: "Pharma Distribution",
      region: "North India (Dehradun)",
      revenue: "₹15 Cr - ₹25 Cr",
      ebitda: "12%",
      growth: "18% YoY",
      realName: "Maldevta Pharma Solutions",
      location: "Rajpur Road, Dehradun",
      isVerified: true
    },
    {
      id: 2,
      industry: "Hospitality / Boutique Resort",
      region: "South India (Coorg)",
      revenue: "₹8 Cr - ₹12 Cr",
      ebitda: "22%",
      growth: "10% YoY",
      realName: "Riverstone Heritage Resort",
      location: "Coorg, Karnataka",
      isVerified: true
    },
    {
      id: 3,
      industry: "Manufacturing (Auto-Parts)",
      region: "West India (Pune)",
      revenue: "₹45 Cr - ₹60 Cr",
      ebitda: "8%",
      growth: "25% YoY",
      realName: "Precision Gears Pvt Ltd",
      location: "Chakan, Pune",
      isVerified: false
    }
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-[#0f172a]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-sm shadow-lg shadow-blue-500/20">
              <Shield size={24} className="text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight uppercase">Trade<span className="text-blue-500">Hub</span></span>
          </div>
          <div className="flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Listings</a>
            <a href="#" className="hover:text-white transition-colors">How it Works</a>
            <button className="bg-slate-800 text-white px-5 py-2.5 rounded-sm hover:bg-slate-700 transition-all border border-slate-700">
              Login
            </button>
            <button className="bg-blue-600 text-white px-5 py-2.5 rounded-sm hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="py-24 px-6 text-center border-b border-slate-800/50 bg-gradient-to-b from-blue-500/5 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-8">
            <BadgeCheck size={14} /> CA-Backed M&A Marketplace
          </div>
          <h1 className="text-6xl font-extrabold tracking-tight mb-6 leading-[1.1]">
            India's Most Trusted <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">MSME Acquisition</span> Vault.
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Secure, verified, and frictionless business transfers. Gated by professional diligence and Aadhaar-linked NDAs.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="group bg-blue-600 text-white px-8 py-4 rounded-sm font-bold text-lg hover:bg-blue-500 transition-all flex items-center gap-2 shadow-xl shadow-blue-600/20">
              Explore Listings <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-slate-800 text-white px-8 py-4 rounded-sm font-bold text-lg hover:bg-slate-700 transition-all border border-slate-700">
              List Your Business
            </button>
          </div>
        </div>
      </header>

      {/* Discovery Feed */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Live Opportunities</h2>
            <p className="text-slate-500">Discover hand-picked, CA-verified businesses for sale.</p>
          </div>
          <div className="flex items-center gap-4">
            {!isNdaSigned ? (
              <button 
                onClick={() => setIsNdaSigned(true)}
                className="flex items-center gap-2 bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 px-4 py-2 rounded-sm text-sm font-bold hover:bg-indigo-600/20 transition-all"
              >
                <Lock size={16} /> Sign Master NDA to Unmask Data
              </button>
            ) : (
              <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-sm text-sm font-bold">
                <BadgeCheck size={16} /> NDA Signed & Verified
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listings.map((item) => (
            <div key={item.id} className="bg-slate-900/50 border border-slate-800 p-8 rounded-sm hover:border-blue-500/50 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                {item.isVerified && (
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-blue-400 bg-blue-500/10 px-2 py-1 rounded-sm border border-blue-500/20">
                    <FileCheck size={12} /> CA Verified
                  </div>
                )}
              </div>

              <div className="mb-6">
                <span className="text-blue-500 font-bold text-xs uppercase tracking-widest">{item.industry}</span>
                <h3 className="text-xl font-bold mt-1 mb-2">{item.region}</h3>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Revenue Band</span>
                  <span className="font-mono font-bold text-slate-200">{item.revenue}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">EBITDA Margin</span>
                  <span className="font-mono font-bold text-blue-400">{item.ebitda}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Growth Velocity</span>
                  <span className="font-mono font-bold text-emerald-400">{item.growth}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-800">
                <div className="mb-6 relative h-12">
                  {!isNdaSigned ? (
                    <div className="absolute inset-0 flex flex-col justify-center">
                       <div className="flex items-center gap-2 text-slate-500 blur-[4px] select-none">
                        <span className="font-bold">Entity Name: </span> {item.realName}
                      </div>
                      <div className="flex items-center gap-2 text-slate-500 blur-[4px] select-none">
                        <span className="font-bold">Exact Location: </span> {item.location}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center bg-[#0f172a]/20">
                        <EyeOff size={20} className="text-slate-600" />
                      </div>
                    </div>
                  ) : (
                    <div className="animate-in fade-in slide-in-from-top-2 duration-500">
                      <div className="flex items-center gap-2 text-slate-300 text-sm">
                        <span className="font-bold text-blue-400">Entity Name: </span> {item.realName}
                      </div>
                      <div className="flex items-center gap-2 text-slate-300 text-sm mt-1">
                        <span className="font-bold text-blue-400">Exact Location: </span> {item.location}
                      </div>
                    </div>
                  )}
                </div>
                <button className="w-full bg-slate-800 text-white py-3 rounded-sm font-bold text-sm hover:bg-blue-600 transition-all border border-slate-700 hover:border-blue-500">
                  {isNdaSigned ? "Enter Deal Room" : "Sign NDA to Unlock Details"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Stats */}
      <section className="bg-slate-900/30 border-y border-slate-800 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-extrabold text-white mb-2">₹500 Cr+</div>
            <div className="text-slate-500 text-sm uppercase tracking-widest font-bold">Aggregate Deal Value</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-white mb-2">100%</div>
            <div className="text-slate-500 text-sm uppercase tracking-widest font-bold">CA Verified Listings</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-white mb-2">48h</div>
            <div className="text-slate-500 text-sm uppercase tracking-widest font-bold">Avg. NDA Verification</div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-white mb-2">250+</div>
            <div className="text-slate-500 text-sm uppercase tracking-widest font-bold">Active Buyers</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-2 opacity-50">
            <Shield size={20} />
            <span className="text-lg font-bold tracking-tight uppercase">TradeHub</span>
          </div>
          <p className="text-slate-500 text-sm">© 2026 TradeHub India. Built for High-Trust MSME M&A.</p>
          <div className="flex gap-6 text-slate-500 text-sm">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TradeHubMVP;
