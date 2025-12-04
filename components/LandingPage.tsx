
import React from 'react';
import { 
  ArrowRight, Zap, Globe, Layers, ShieldCheck, 
  ChevronDown, CheckCircle2, Lock, FileCode, Terminal, LayoutTemplate, Network, Wallet, BarChart3
} from 'lucide-react';
import { Button } from './ui/Button';
import { MOCK_OPPORTUNITIES } from '../constants';
import { SuilendLogo, ScallopLogo, NaviLogo } from './ui/Icons';

interface LandingPageProps {
  onConnect: () => void;
}

const FAQItem: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <div className="border border-white/10 bg-[#240046]/40 backdrop-blur-sm transition-all duration-300 rounded-lg overflow-hidden hover:border-proton-cyan/30">
      <button 
        className="w-full px-6 py-4 flex justify-between items-center text-left hover:bg-white/5 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-bold text-white uppercase tracking-wide text-sm md:text-base pr-4">{q}</span>
        <ChevronDown 
          size={20} 
          className={`text-proton-pink transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 pb-6 text-gray-400 font-mono text-sm leading-relaxed border-t border-white/5 pt-4">
          {a}
        </div>
      </div>
    </div>
  );
};

export const LandingPage: React.FC<LandingPageProps> = ({ onConnect }) => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] relative overflow-hidden">
      
      {/* Background FX */}
      <div className="retro-sun animate-pulse-slow"></div>
      <div className="retro-grid"></div>

      {/* --- HERO --- */}
      <main className="flex-grow flex flex-col items-center justify-center text-center px-4 sm:px-6 relative z-10 py-20 lg:py-32">
        <div className="relative z-10 max-w-5xl mx-auto space-y-8 animate-slide-up">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-proton-pink/30 bg-[#10002b]/60 backdrop-blur-xl text-proton-pink text-xs font-bold uppercase tracking-widest rounded-full shadow-[0_0_20px_rgba(255,113,206,0.2)]">
            <span className="w-2 h-2 bg-proton-pink rounded-full animate-pulse"></span>
            Sui Mainnet Live
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black italic tracking-tighter text-white mb-6 leading-[0.9] drop-shadow-xl text-shadow-neon select-none">
            MAXIMIZE <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-proton-cyan via-white to-proton-pink animate-gradient-x">
              YIELD VELOCITY
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 font-mono max-w-3xl mx-auto leading-relaxed px-4">
            The unified aggregation layer for the entire Sui DeFi ecosystem. 
            Seamlessly lend on <span className="text-proton-cyan font-bold">Suilend</span>, <span className="text-proton-pink font-bold">Scallop</span> & <span className="text-proton-lime font-bold">Navi</span> from one real-time dashboard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
            <Button size="lg" variant="primary" onClick={onConnect} className="w-full sm:w-auto text-lg px-12 py-5 shadow-neon-cyan hover:scale-105 transition-transform">
              LAUNCH APP
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto px-12 py-5 backdrop-blur-md bg-white/5 hover:bg-white/10">
              READ DOCS
            </Button>
          </div>
        </div>

        {/* Live Preview Ticker */}
        <div className="w-full mt-24 border-y border-white/5 bg-[#10002b]/80 backdrop-blur-md overflow-hidden py-4">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex gap-16 px-8">
                {MOCK_OPPORTUNITIES.map((op) => (
                  <div key={op.id} className="flex items-center gap-3 text-sm font-mono font-bold text-gray-400">
                    <span className="text-proton-cyan">●</span> {op.asset} 
                    <span className={`text-xs px-1.5 py-0.5 rounded ${op.platform === 'Suilend' ? 'bg-blue-500/20 text-blue-400' : op.platform === 'Scallop' ? 'bg-pink-500/20 text-pink-400' : 'bg-green-500/20 text-green-400'}`}>{op.platform}</span>
                    <span className="text-proton-lime">+{op.apy}%</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* --- HOW IT WORKS --- */}
      <section id="features" className="py-24 relative z-10 scroll-mt-20 bg-[#0a001a]/50 border-t border-white/5">
         <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16 space-y-4">
               <h2 className="text-3xl md:text-5xl font-black italic text-white uppercase tracking-tighter">
                 How It <span className="text-proton-cyan text-shadow-cyan">Works</span>
               </h2>
               <p className="text-gray-400 max-w-xl mx-auto font-mono">Lend smarter in 3 steps.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { icon: Wallet, title: "1. Connect Wallet", desc: "Link any Sui wallet. We scan the chain for your assets instantly." },
                 { icon: BarChart3, title: "2. Compare Rates", desc: "View real-time APY from Suilend, Scallop, and Navi side-by-side." },
                 { icon: Zap, title: "3. 1-Click Lend", desc: "Deposit instantly. Smart contracts route your funds securely." }
               ].map((step, idx) => (
                 <div key={idx} className="relative p-8 border border-white/10 bg-[#150530]/50 backdrop-blur-md rounded-2xl group hover:-translate-y-2 transition-transform duration-300">
                    <div className="absolute -top-6 left-8 text-8xl font-black text-white/5 select-none z-0">{idx + 1}</div>
                    <div className="relative z-10">
                       <div className="w-16 h-16 bg-proton-cyan/10 rounded-2xl flex items-center justify-center text-proton-cyan mb-6 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(1,205,254,0.1)] border border-proton-cyan/20">
                          <step.icon size={32} />
                       </div>
                       <h3 className="text-xl font-black italic text-white mb-3 uppercase tracking-wide">{step.title}</h3>
                       <p className="text-gray-400 text-sm leading-relaxed font-mono">{step.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* --- PLATFORM COMPARISON --- */}
      <section className="py-24 relative z-10 bg-[#10002b] border-t border-white/5">
         <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16 space-y-4">
               <h2 className="text-3xl md:text-5xl font-black italic text-white uppercase tracking-tighter">
                 All Major Sui <span className="text-proton-pink text-shadow-neon">Lending Platforms</span>
               </h2>
               <p className="text-gray-400 max-w-xl mx-auto font-mono">Access everything in one place.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {/* Suilend */}
               <div className="bg-[#150530] border border-proton-cyan/30 rounded-xl p-8 flex flex-col items-center hover:bg-[#1a0a40] transition-colors group relative overflow-hidden">
                  <div className="absolute inset-0 bg-proton-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <SuilendLogo className="w-20 h-20 mb-6 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-2xl font-black italic text-white mb-4">SUILEND</h3>
                  <div className="grid grid-cols-2 gap-4 w-full border-t border-white/10 pt-4">
                     <div className="text-center">
                        <div className="text-xs text-gray-500 font-mono mb-1">BEST APY</div>
                        <div className="text-xl font-bold text-proton-cyan">5.8%</div>
                     </div>
                     <div className="text-center">
                        <div className="text-xs text-gray-500 font-mono mb-1">TVL</div>
                        <div className="text-xl font-bold text-white">$12.4M</div>
                     </div>
                  </div>
               </div>

               {/* Scallop */}
               <div className="bg-[#150530] border border-proton-pink/30 rounded-xl p-8 flex flex-col items-center hover:bg-[#1a0a40] transition-colors group relative overflow-hidden">
                  <div className="absolute inset-0 bg-proton-pink/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <ScallopLogo className="w-20 h-20 mb-6 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-2xl font-black italic text-white mb-4">SCALLOP</h3>
                  <div className="grid grid-cols-2 gap-4 w-full border-t border-white/10 pt-4">
                     <div className="text-center">
                        <div className="text-xs text-gray-500 font-mono mb-1">BEST APY</div>
                        <div className="text-xl font-bold text-proton-pink">7.2%</div>
                     </div>
                     <div className="text-center">
                        <div className="text-xs text-gray-500 font-mono mb-1">TVL</div>
                        <div className="text-xl font-bold text-white">$8.7M</div>
                     </div>
                  </div>
               </div>

               {/* Navi */}
               <div className="bg-[#150530] border border-proton-lime/30 rounded-xl p-8 flex flex-col items-center hover:bg-[#1a0a40] transition-colors group relative overflow-hidden">
                  <div className="absolute inset-0 bg-proton-lime/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <NaviLogo className="w-20 h-20 mb-6 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-2xl font-black italic text-white mb-4">NAVI</h3>
                  <div className="grid grid-cols-2 gap-4 w-full border-t border-white/10 pt-4">
                     <div className="text-center">
                        <div className="text-xs text-gray-500 font-mono mb-1">BEST APY</div>
                        <div className="text-xl font-bold text-proton-lime">4.3%</div>
                     </div>
                     <div className="text-center">
                        <div className="text-xs text-gray-500 font-mono mb-1">TVL</div>
                        <div className="text-xl font-bold text-white">$5.2M</div>
                     </div>
                  </div>
               </div>
            </div>
            
            <p className="mt-12 text-center text-sm text-gray-500 font-mono uppercase tracking-widest animate-pulse">Plus more coming soon...</p>
         </div>
      </section>

      {/* --- STATS --- */}
      <section id="stats" className="py-24 bg-[#050010] relative z-10 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-white/5">
                {[
                  { label: "TVL Aggregated", val: "$450M+", color: "text-proton-pink" },
                  { label: "Protocols", val: "3", color: "text-proton-cyan" },
                  { label: "Active Users", val: "12.4K", color: "text-proton-lime" },
                  { label: "Uptime", val: "99.9%", color: "text-white" }
                ].map((stat, i) => (
                  <div key={i} className="group px-4">
                      <h3 className={`text-4xl md:text-5xl font-mono font-bold ${stat.color} mb-2 group-hover:scale-110 transition-transform duration-300`}>{stat.val}</h3>
                      <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em]">{stat.label}</p>
                  </div>
                ))}
            </div>
        </div>
      </section>

      {/* --- DEVELOPERS --- */}
      <section className="py-24 relative z-10">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2 space-y-6">
               <div className="inline-flex items-center gap-2 text-proton-cyan font-mono text-xs uppercase tracking-widest mb-2">
                  <Terminal size={14} /> For Developers
               </div>
               <h2 className="text-4xl md:text-5xl font-black italic text-white uppercase leading-tight">
                  Build on <br/> Proton SDK
               </h2>
               <p className="text-gray-400 text-lg leading-relaxed">
                  Integrate lending yields into your dApp, wallet, or game with just a few lines of code. Our SDK abstracts away the complexity of Move smart contracts.
               </p>
               <div className="flex gap-4 pt-4">
                  <Button variant="secondary">VIEW GITHUB</Button>
                  <Button variant="ghost">API DOCS</Button>
               </div>
            </div>
            
            <div className="md:w-1/2 w-full">
               <div className="bg-[#10002b] rounded-xl border border-white/10 p-6 font-mono text-sm shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-proton-pink to-proton-cyan"></div>
                  <div className="flex gap-2 mb-4">
                     <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                     <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                     <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                  </div>
                  <div className="space-y-2 text-gray-400">
                     <div className="flex">
                        <span className="text-proton-pink mr-2">import</span>
                        <span className="text-white">{'{ ProtonClient }'}</span>
                        <span className="text-proton-pink mx-2">from</span>
                        <span className="text-green-400">'@proton/sdk'</span>;
                     </div>
                     <div className="text-gray-600 italic">// Initialize client</div>
                     <div>
                        <span className="text-proton-cyan">const</span> client = <span className="text-proton-pink">new</span> ProtonClient();
                     </div>
                     <div className="text-gray-600 italic mt-4">// Fetch best APY for SUI</div>
                     <div>
                        <span className="text-proton-cyan">const</span> bestRate = <span className="text-proton-pink">await</span> client.getBestRate(<span className="text-green-400">'SUI'</span>);
                     </div>
                     <div className="pl-4 border-l-2 border-white/10 mt-2">
                        <span className="text-proton-cyan">console</span>.log(bestRate); 
                        <span className="text-gray-500"> // {`{ protocol: 'Suilend', apy: 12.4 }`}</span>
                     </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10002b] to-transparent opacity-50 pointer-events-none"></div>
               </div>
            </div>
         </div>
      </section>

      {/* --- FAQ --- */}
      <section id="faq" className="py-24 relative z-10 bg-[#0a001a]/50 scroll-mt-20 border-t border-white/5">
         <div className="max-w-3xl mx-auto px-6 space-y-12">
            <h2 className="text-3xl font-black italic text-center text-white uppercase">FAQ</h2>
            <div className="space-y-4">
              <FAQItem q="Is there a fee for using Proton?" a="Proton charges a 0% fee on deposits. We optimize routes for free." />
              <FAQItem q="Are my funds locked?" a="No. Proton is non-custodial. You can withdraw instantly at any time." />
              <FAQItem q="Which wallets are supported?" a="We support Suiet, Ethos, Martian, and all standard Sui wallets." />
            </div>
         </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="border-t border-white/10 bg-[#050010] relative z-10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2 space-y-6">
                <div className="text-3xl font-black italic tracking-tighter text-white">PROTON</div>
                <p className="text-gray-400 text-sm max-w-sm font-mono leading-relaxed">
                    The advanced lending aggregator for the Sui Network.
                </p>
                <div className="flex gap-4">
                   {['Twitter', 'Discord', 'GitHub'].map(social => (
                     <button key={social} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-proton-cyan hover:text-black transition-all">
                       <Globe size={18} />
                     </button>
                   ))}
                </div>
            </div>
            <div>
                <h4 className="font-bold text-white uppercase tracking-widest mb-6 text-xs">Ecosystem</h4>
                <ul className="space-y-3 text-sm text-gray-400 font-mono">
                    <li className="hover:text-proton-cyan cursor-pointer">Suilend</li>
                    <li className="hover:text-proton-cyan cursor-pointer">Scallop</li>
                    <li className="hover:text-proton-cyan cursor-pointer">Navi Protocol</li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold text-white uppercase tracking-widest mb-6 text-xs">Legal</h4>
                <ul className="space-y-3 text-sm text-gray-400 font-mono">
                    <li className="hover:text-proton-cyan cursor-pointer">Terms</li>
                    <li className="hover:text-proton-cyan cursor-pointer">Privacy</li>
                </ul>
            </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex justify-between items-center">
            <div className="text-xs text-gray-600 font-mono">© 2024 PROTON.</div>
            <div className="text-xs font-mono uppercase text-gray-500 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                OPERATIONAL
            </div>
        </div>
      </footer>
    </div>
  );
};
