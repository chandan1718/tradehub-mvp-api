import React, { useState } from 'react';
import { 
  Shield, 
  Lock, 
  FileCheck, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  BadgeCheck, 
  LayoutDashboard, 
  Users, 
  FileSearch, 
  Settings,
  Bell,
  Search,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  Building2
} from 'lucide-react';

const TradeHubUI = () => {
  const [view, setView] = useState('marketplace'); // marketplace, seller-wizard, ca-dashboard
  const [step, setStep] = useState(1);
  const [isNdaSigned, setIsNdaSigned] = useState(false);

  // --- MOCK DATA ---
  const listings = [
    {
      id: "TH-402",
      industry: "Pharma Distribution",
      region: "North India (Dehradun)",
      revenue: "₹15 Cr - ₹25 Cr",
      ebitda: "12%",
      growth: "18% YoY",
      realName: "Maldevta Pharma Solutions",
      location: "Rajpur Road, Dehradun",
      isVerified: true,
      status: "Live",
      lastActivity: "2h ago"
    },
    {
      id: "TH-405",
      industry: "Boutique Resort",
      region: "South India (Coorg)",
      revenue: "₹8 Cr - ₹12 Cr",
      ebitda: "22%",
      growth: "10% YoY",
      realName: "Riverstone Heritage",
      location: "Coorg, Karnataka",
      isVerified: true,
      status: "In Due Diligence",
      lastActivity: "5m ago"
    }
  ];

  // --- COMPONENTS ---

  const Navigation = () => (
    <nav className="border-b border-slate-800 bg-[#020617] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('marketplace')}>
          <Shield size={20} className="text-blue-500" />
          <span className="text-lg font-bold tracking-tighter uppercase">Trade<span className="text-blue-500">Hub</span></span>
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setView('marketplace')}
            className={`text-xs font-bold uppercase tracking-wider ${view === 'marketplace' ? 'text-blue-500' : 'text-slate-400'}`}
          >
            Marketplace
          </button>
          <button 
            onClick={() => setView('seller-wizard')}
            className={`text-xs font-bold uppercase tracking-wider ${view === 'seller-wizard' ? 'text-blue-500' : 'text-slate-400'}`}
          >
            List Business
          </button>
          <button 
            onClick={() => setView('ca-dashboard')}
            className={`text-xs font-bold uppercase tracking-wider ${view === 'ca-dashboard' ? 'text-blue-500' : 'text-slate-400'}`}
          >
            CA Cockpit
          </button>
          <div className="h-4 w-[1px] bg-slate-800 ml-2"></div>
          <Bell size={18} className="text-slate-500 hover:text-white cursor-pointer" />
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold">JD</div>
        </div>
      </div>
    </nav>
  );

  const MarketplaceView = () => (
    <div className="animate-in fade-in duration-500">
      <header className="py-16 px-6 bg-gradient-to-b from-blue-900/10 to-transparent border-b border-slate-900">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-extrabold mb-4">Investment Discovery</h1>
          <p className="text-slate-500 max-w-xl">Explore CA-verified MSME opportunities. Data is anonymized until an NDA is secured.</p>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-end mb-8">
            <div className="flex gap-4">
                <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-sm flex items-center gap-2">
                    <Search size={16} className="text-slate-500" />
                    <input className="bg-transparent border-none focus:outline-none text-sm w-64" placeholder="Filter by sector or region..." />
                </div>
            </div>
            {!isNdaSigned ? (
                <button onClick={() => setIsNdaSigned(true)} className="bg-blue-600 text-white px-4 py-2 text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-blue-500 transition-all">
                    <Lock size={14} /> Sign Master NDA to Unmask
                </button>
            ) : (
                <div className="text-emerald-400 text-xs font-bold uppercase flex items-center gap-2 bg-emerald-500/5 px-4 py-2 border border-emerald-500/20">
                    <BadgeCheck size={14} /> NDA Verified
                </div>
            )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {listings.map(l => (
            <div key={l.id} className="bg-[#020617] border border-slate-800 p-8 hover:border-blue-900 transition-all group">
              <div className="flex justify-between items-start mb-6">
                <div>
                    <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">{l.industry}</span>
                    <h3 className="text-xl font-bold">{l.region}</h3>
                    <span className="text-[9px] text-slate-600 font-mono">ID: {l.id}</span>
                </div>
                <div className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-1 rounded-sm flex items-center gap-1 text-[9px] font-bold uppercase">
                    <FileCheck size={12} /> CA Verified
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="p-3 bg-slate-900/50 border border-slate-800/50">
                    <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">Revenue</div>
                    <div className="text-sm font-bold font-mono text-slate-200">{l.revenue}</div>
                </div>
                <div className="p-3 bg-slate-900/50 border border-slate-800/50">
                    <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">EBITDA</div>
                    <div className="text-sm font-bold font-mono text-blue-400">{l.ebitda}</div>
                </div>
                <div className="p-3 bg-slate-900/50 border border-slate-800/50">
                    <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">Growth</div>
                    <div className="text-sm font-bold font-mono text-emerald-400">{l.growth}</div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-900">
                <div className="h-10 mb-4 flex items-center">
                    {!isNdaSigned ? (
                        <div className="w-full h-8 bg-slate-900/50 animate-pulse rounded-sm flex items-center justify-center">
                            <EyeOff size={14} className="text-slate-700" />
                        </div>
                    ) : (
                        <div className="animate-in slide-in-from-left-2">
                             <div className="text-sm"><span className="text-blue-500 font-bold">Entity:</span> {l.realName}</div>
                             <div className="text-[11px] text-slate-500">{l.location}</div>
                        </div>
                    )}
                </div>
                <button className="w-full bg-slate-900 border border-slate-800 py-3 text-xs font-bold uppercase tracking-widest hover:bg-blue-600 hover:border-blue-500 transition-all">
                    {isNdaSigned ? "Enter Deal Room" : "Request Access"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );

  const SellerWizardView = () => (
    <div className="max-w-2xl mx-auto py-20 px-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-12">
        <h2 className="text-3xl font-extrabold mb-2">Onboard Your Business</h2>
        <p className="text-slate-500">Follow the CA-mandated steps to generate a verified listing.</p>
        
        {/* Progress Bar */}
        <div className="flex gap-2 mt-8">
            {[1, 2, 3, 4].map(i => (
                <div key={i} className={`h-1 flex-1 transition-all ${step >= i ? 'bg-blue-500' : 'bg-slate-800'}`}></div>
            ))}
        </div>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 p-10 rounded-sm">
        {step === 1 && (
            <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <BadgeCheck className="text-blue-500" /> 1. Identity & Proof of Existence
                </h3>
                <div className="space-y-6">
                    <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-500 mb-2 tracking-widest">Business PAN / GSTIN</label>
                        <div className="flex gap-2">
                            <input className="flex-1 bg-slate-950 border border-slate-800 p-4 text-sm font-mono focus:border-blue-500 focus:outline-none" placeholder="Enter 15-digit GSTIN" />
                            <button className="bg-blue-600 px-6 font-bold text-xs uppercase hover:bg-blue-500 transition-all">Fetch</button>
                        </div>
                    </div>
                    <div className="p-4 bg-blue-500/5 border border-blue-500/10 rounded-sm opacity-50 italic text-xs text-slate-400">
                        System will auto-pull Legal Name, Address, and Incorporation Date from MCA/GSTN servers.
                    </div>
                </div>
            </div>
        )}

        {step === 2 && (
            <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Building2 className="text-blue-500" /> 2. The Verification Sync
                </h3>
                <p className="text-sm text-slate-500 mb-8">Link your existing platforms for 100% Verified status. Source-verified listings sell 3x faster.</p>
                <div className="grid grid-cols-2 gap-4">
                    <button className="p-6 bg-slate-950 border border-slate-800 hover:border-blue-500 transition-all flex flex-col items-center gap-3">
                        <div className="w-10 h-10 bg-slate-900 rounded-sm flex items-center justify-center font-bold text-xs">Tally</div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Sync Tally</span>
                    </button>
                    <button className="p-6 bg-slate-950 border border-slate-800 hover:border-blue-500 transition-all flex flex-col items-center gap-3">
                        <div className="w-10 h-10 bg-slate-900 rounded-sm flex items-center justify-center font-bold text-xs">AA</div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Account Aggregator</span>
                    </button>
                </div>
                <div className="mt-6 flex items-center gap-2 text-[10px] text-slate-600 uppercase font-bold tracking-tighter">
                    <Shield size={12} /> Data is encrypted via AES-256 (KMS)
                </div>
            </div>
        )}

        {step === 3 && (
            <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <BarChart3 className="text-blue-500" /> 3. Financial Snapshot
                </h3>
                <div className="border-2 border-dashed border-slate-800 p-12 text-center">
                    <div className="inline-flex p-4 bg-slate-900 mb-4">
                        <FileSearch size={32} className="text-slate-600" />
                    </div>
                    <div className="text-sm font-bold mb-1">Drag & Drop Financials</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest">P&L, Balance Sheet, GST Returns (PDF)</div>
                </div>
            </div>
        )}

        {step === 4 && (
             <div className="text-center py-8">
                <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-blue-500/20">
                    <CheckCircle2 size={40} className="text-blue-500" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Submitted for CA Review</h3>
                <p className="text-slate-500 text-sm max-w-sm mx-auto">Our CA partner is now verifying your documents. We will notify you once your teaser is live.</p>
                <div className="mt-8 p-4 bg-slate-950 border border-slate-800 text-left">
                    <div className="text-[10px] font-bold text-slate-600 uppercase mb-2">Next Step</div>
                    <div className="text-xs text-blue-400 font-bold">Reviewing 7% discrepancy in GST vs Revenue...</div>
                </div>
             </div>
        )}

        <div className="mt-12 flex justify-between">
            {step > 1 && step < 4 && (
                <button onClick={() => setStep(step - 1)} className="text-xs font-bold uppercase tracking-widest text-slate-500">Back</button>
            )}
            {step < 4 && (
                <button 
                    onClick={() => setStep(step + 1)} 
                    className="bg-blue-600 px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-blue-500 transition-all ml-auto"
                >
                    {step === 3 ? "Submit to Vault" : "Continue"}
                </button>
            )}
            {step === 4 && (
                <button onClick={() => {setView('marketplace'); setStep(1)}} className="w-full bg-slate-800 py-4 font-bold text-xs uppercase tracking-widest">Return to Home</button>
            )}
        </div>
      </div>
    </div>
  );

  const CADashboardView = () => (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden animate-in fade-in duration-500">
      {/* Sidebar */}
      <aside className="w-64 bg-[#020617] border-r border-slate-900 p-6 flex flex-col gap-2">
        <div className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-4">Operations</div>
        {[
            { id: 'dash', icon: LayoutDashboard, label: 'Deal Cockpit', active: true },
            { id: 'list', icon: Building2, label: 'Pending Reviews', badge: 3 },
            { id: 'buy', icon: Users, label: 'Buyer Requests', badge: 12 },
            { id: 'err', icon: AlertCircle, label: 'SLA Alerts', badge: 1, color: 'text-red-500' }
        ].map(i => (
            <button key={i.id} className={`flex items-center justify-between p-3 rounded-sm transition-all ${i.active ? 'bg-blue-600 text-white' : 'hover:bg-slate-900 text-slate-400'}`}>
                <div className="flex items-center gap-3">
                    <i.icon size={16} />
                    <span className="text-sm font-medium">{i.label}</span>
                </div>
                {i.badge && <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${i.color || 'bg-slate-800 text-slate-300'}`}>{i.badge}</span>}
            </button>
        ))}
        <div className="mt-auto pt-6 border-t border-slate-900">
            <div className="flex items-center gap-3 text-slate-500 hover:text-white cursor-pointer p-3">
                <Settings size={16} />
                <span className="text-sm">Settings</span>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-[#010411] overflow-y-auto">
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">Deal Cockpit</h2>
                <div className="text-xs font-bold text-slate-500 flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                    Agent Active: Monitoring 14 deal states
                </div>
            </div>

            {/* SLA Alert Card */}
            <div className="bg-red-500/5 border border-red-500/20 p-4 mb-8 flex items-center justify-between animate-in slide-in-from-top-4 duration-700">
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-red-500/20 text-red-500 rounded-sm">
                        <AlertCircle size={20} />
                    </div>
                    <div>
                        <div className="text-xs font-bold text-red-400">High Salience: Listing TH-402 Stalled</div>
                        <div className="text-[10px] text-slate-500">Buyer has signed NDA but hasn't entered VDR for 72 hours.</div>
                    </div>
                </div>
                <button className="bg-red-500 text-white text-[10px] font-bold uppercase px-4 py-2 hover:bg-red-600 transition-all">Send Agent Nudge</button>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-8">
                {[
                    { label: 'Avg. Verification Time', val: '4.2h', change: '-12%' },
                    { label: 'Buyer Engagement', val: '88%', change: '+5%' },
                    { label: 'Pipeline Value', val: '₹142 Cr', change: '+₹12 Cr' }
                ].map((s, idx) => (
                    <div key={idx} className="bg-slate-900/40 border border-slate-900 p-6">
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{s.label}</div>
                        <div className="flex items-baseline gap-3">
                            <div className="text-2xl font-bold font-mono">{s.val}</div>
                            <div className="text-[10px] font-bold text-emerald-500">{s.change}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-slate-900/30 border border-slate-900">
                <div className="p-4 border-b border-slate-900 flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Live Pipeline</span>
                    <Search size={14} className="text-slate-700" />
                </div>
                <table className="w-full text-left">
                    <thead>
                        <tr className="text-[10px] font-bold text-slate-600 uppercase border-b border-slate-900">
                            <th className="p-4">Deal ID</th>
                            <th className="p-4">Industry</th>
                            <th className="p-4">Stage</th>
                            <th className="p-4">Activity</th>
                            <th className="p-4">Salience</th>
                        </tr>
                    </thead>
                    <tbody className="text-xs font-medium">
                        {listings.map(l => (
                            <tr key={l.id} className="border-b border-slate-900/50 hover:bg-slate-900/20 cursor-pointer transition-all">
                                <td className="p-4 font-mono">{l.id}</td>
                                <td className="p-4">{l.industry}</td>
                                <td className="p-4">
                                    <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-sm text-[9px] font-bold uppercase tracking-tighter">
                                        {l.status}
                                    </span>
                                </td>
                                <td className="p-4 text-slate-500">{l.lastActivity}</td>
                                <td className="p-4">
                                    <div className="h-1 w-16 bg-slate-800 rounded-full overflow-hidden">
                                        <div className={`h-full bg-blue-500 ${l.id === 'TH-402' ? 'w-[85%] bg-red-500' : 'w-[40%]'}`}></div>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      </main>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-blue-500/30">
      <Navigation />
      
      {view === 'marketplace' && <MarketplaceView />}
      {view === 'seller-wizard' && <SellerWizardView />}
      {view === 'ca-dashboard' && <CADashboardView />}

      {/* Persistent Agent Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#020617] border-t border-slate-900 h-8 flex items-center px-6 justify-between z-[100]">
        <div className="flex items-center gap-4 text-[9px] font-bold uppercase tracking-widest text-slate-600">
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> System Healthy</span>
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> 14 Active Deals</span>
        </div>
        <div className="text-[9px] font-bold uppercase tracking-widest text-blue-500/50 animate-pulse">
            TradeHub Agent: Monitoring Context...
        </div>
      </div>
    </div>
  );
};

export default TradeHubUI;
