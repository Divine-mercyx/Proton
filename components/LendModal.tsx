import React, { useState, useEffect } from 'react';
import { X, Info, TrendingUp, Sparkles, ArrowRight, CheckCircle, Cpu, Loader2, RefreshCw, Wallet, ArrowDown } from 'lucide-react';
import { Button } from './ui/Button';
import { LendingOpportunity } from '../types';
import { SuilendLogo, ScallopLogo, NaviLogo } from './ui/Icons';
import { calculateYieldDisplay } from '../utils/earningsCalculator';
import { DataService } from '../services/DataService';
import { SuiClient, getFullnodeUrl } from '@mysten/sui/client';


const client = new SuiClient({ url: getFullnodeUrl("mainnet") });

interface LendModalProps {
  opportunity: LendingOpportunity | null;
  isOpen: boolean;
  onClose: () => void;
  userBalance: number; // In SUI
  tokenPrice?: number; // Deprecated/Ignored in favor of live fetch
}

export const LendModal: React.FC<LendModalProps> = ({ 
  opportunity, 
  isOpen, 
  onClose, 
  userBalance
}) => {
  const [amount, setAmount] = useState<string>('');
  const [step, setStep] = useState<'idle' | 'swapping' | 'broadcasting' | 'success'>('idle');
  const [prices, setPrices] = useState<{sui: number, target: number}>({ sui: 0, target: 0 });
  const [loadingPrice, setLoadingPrice] = useState(false);
  const [balance, setBalance] = useState<number | null>(null);

  
  useEffect(() => {
    if (isOpen && opportunity) {
      setStep('idle');
      setAmount('');
      
      const fetchPrices = async () => {
        setLoadingPrice(true);
        try {
            const [sui, target] = await Promise.all([
                DataService.getSuiPrice(),
                DataService.getTokenPrice(opportunity.symbol)
            ]);
            setPrices({ sui, target: target || 1 }); // Default to 1 to prevent div by zero
        } catch (e) {
            console.error(e);
        } finally {
            setLoadingPrice(false);
        }
      };
      fetchPrices();
    }
  }, [isOpen, opportunity]);

  if (!opportunity) return null;

  const isSwapRequired = opportunity.symbol !== 'SUI';
  const numericAmount = parseFloat(amount) || 0;
  
  // Calculations
  const usdValue = numericAmount * prices.sui; // Input is always SUI
  const yieldInfo = calculateYieldDisplay(opportunity.apy, usdValue);
  
  // Swap Output Calculation
  const swapRate = prices.target > 0 ? prices.sui / prices.target : 0;
  const estimatedOutput = numericAmount * swapRate;

  const handleMax = () => setAmount((userBalance * 0.99).toFixed(4)); // Leave dust

  const handleAction = () => {
    if (isSwapRequired) {
        setStep('swapping');
        setTimeout(() => setStep('broadcasting'), 2500); // Wait for swap
        setTimeout(() => setStep('success'), 5500); // Wait for deposit
    } else {
        setStep('broadcasting');
        setTimeout(() => setStep('success'), 2500);
    }
  };

  return (
    <div className={`fixed inset-0 z-[60] overflow-hidden ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-[#050010]/80 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div 
        className={`absolute top-0 right-0 h-full w-full max-w-md bg-[#10002b] border-l border-proton-cyan/30 shadow-[-20px_0_50px_rgba(1,205,254,0.15)] transform transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-[#150530]">
           <div className="flex items-center gap-4">
              <div className="p-2 bg-white/5 rounded-lg border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                 {opportunity.platform === 'Suilend' && <SuilendLogo className="w-8 h-8" />}
                 {opportunity.platform === 'Scallop' && <ScallopLogo className="w-8 h-8" />}
                 {opportunity.platform === 'Navi' && <NaviLogo className="w-8 h-8" />}
              </div>
              <div>
                <h3 className="text-xl font-black italic text-white uppercase tracking-wider">{opportunity.platform}</h3>
                <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                   <span className="w-2 h-2 rounded-full bg-proton-lime animate-pulse"></span>
                   LIVE POOL
                </div>
              </div>
           </div>
           <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
             <X size={24} />
           </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Asset Info Card */}
          <div className="bg-gradient-to-br from-[#240046] to-[#150530] rounded-xl p-6 border border-proton-pink/20 relative overflow-hidden group">
             <Cpu className="absolute -right-4 -top-4 text-white/5 w-32 h-32 rotate-12" />
             <div className="relative z-10 flex justify-between items-end">
                <div>
                   <span className="text-xs font-bold text-proton-pink uppercase tracking-widest block mb-2">Target Asset</span>
                   <div className="text-4xl font-black italic text-white">{opportunity.symbol}</div>
                   <span className="text-sm font-mono text-gray-400">{opportunity.asset}</span>
                </div>
                <div className="text-right">
                   <span className="text-xs font-bold text-proton-cyan uppercase tracking-widest block mb-1">APY</span>
                   <div className="text-3xl font-mono font-bold text-proton-lime drop-shadow-[0_0_8px_rgba(5,255,161,0.5)]">{opportunity.apy}%</div>
                </div>
             </div>
          </div>

          {step === 'success' ? (
             <div className="flex flex-col items-center justify-center space-y-6 py-10 animate-slide-up">
                <div className="w-24 h-24 rounded-full bg-proton-lime/10 border-2 border-proton-lime flex items-center justify-center shadow-[0_0_40px_rgba(5,255,161,0.3)]">
                   <CheckCircle size={48} className="text-proton-lime" />
                </div>
                <div className="text-center">
                   <h2 className="text-3xl font-black italic text-white mb-2">COMPLETE</h2>
                   <p className="text-gray-400 font-mono">
                       {isSwapRequired ? `Swapped SUI & Deposited ${opportunity.symbol}` : `Deposited ${opportunity.symbol}`}
                   </p>
                </div>
                <div className="w-full bg-[#0a001a] border border-white/10 rounded-lg p-4 font-mono text-sm space-y-2">
                   <div className="flex justify-between">
                      <span className="text-gray-500">Tx Hash</span>
                      <span className="text-proton-cyan truncate w-32">0x3fa...92b1</span>
                   </div>
                   <div className="flex justify-between">
                      <span className="text-gray-500">Status</span>
                      <span className="text-proton-lime">Confirmed</span>
                   </div>
                </div>
                <Button onClick={onClose} variant="secondary" className="w-full">CLOSE</Button>
             </div>
          ) : (
             <>
               <div className="space-y-4">
                  {/* Warning for Swap */}
                  {isSwapRequired && (
                      <div className="flex items-center gap-3 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-yellow-200 text-xs font-mono">
                          <RefreshCw size={14} className="shrink-0" />
                          <span>Auto-swap enabled: You will pay in SUI.</span>
                      </div>
                  )}

                  <label className="flex justify-between text-sm font-bold text-gray-400 uppercase tracking-wider">
                     <span>You Pay</span>
                     <span>Balance: <span className="text-white">{userBalance.toFixed(4)} SUI</span></span>
                  </label>
                  
                  <div className="relative">
                     <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        disabled={step !== 'idle'}
                        className="w-full bg-[#0a001a] border-2 border-white/10 focus:border-proton-cyan rounded-xl py-5 pl-5 pr-24 text-3xl font-mono text-white placeholder-gray-700 outline-none transition-all shadow-inner"
                     />
                     <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        <span className="text-xs font-bold text-gray-500">SUI</span>
                        <button 
                            onClick={handleMax}
                            className="px-2 py-1 bg-proton-cyan/10 hover:bg-proton-cyan text-proton-cyan hover:text-[#10002b] text-[10px] font-bold rounded transition-colors"
                        >
                            MAX
                        </button>
                     </div>
                  </div>

                  {/* Swap Preview */}
                  {isSwapRequired && numericAmount > 0 && (
                      <div className="relative">
                          <div className="absolute left-1/2 -top-3 -translate-x-1/2 bg-[#10002b] p-1 border border-white/10 rounded-full z-10">
                              <ArrowDown size={14} className="text-proton-pink" />
                          </div>
                          <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex justify-between items-center">
                              <div>
                                  <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Receive (Est.)</div>
                                  <div className="text-xl font-mono text-white font-bold">
                                      {loadingPrice ? <Loader2 className="animate-spin h-5 w-5" /> : estimatedOutput.toFixed(4)}
                                  </div>
                              </div>
                              <div className="text-right">
                                  <div className="text-lg font-bold text-proton-pink">{opportunity.symbol}</div>
                                  <div className="text-[10px] text-gray-500 font-mono">
                                      1 SUI ≈ {swapRate.toFixed(4)} {opportunity.symbol}
                                  </div>
                              </div>
                          </div>
                      </div>
                  )}
                  
                  <div className="flex justify-between px-2 text-xs font-mono">
                     <span className="text-gray-500">≈ ${usdValue.toFixed(2)} USD</span>
                     {numericAmount > userBalance && <span className="text-red-500 font-bold">INSUFFICIENT SUI</span>}
                  </div>
               </div>

               {numericAmount > 0 && (
                 <div className="bg-[#150530] border border-proton-lime/20 rounded-lg p-5 space-y-4 animate-slide-up">
                    <div className="flex items-center gap-2 text-proton-lime text-xs font-bold uppercase tracking-wider">
                       <Sparkles size={14} /> Yield Projection
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                          <div className="text-gray-500 text-xs mb-1">Daily</div>
                          <div className="text-white font-mono font-bold">+${yieldInfo.dailyEarnings.toFixed(4)}</div>
                       </div>
                       <div>
                          <div className="text-gray-500 text-xs mb-1">Monthly</div>
                          <div className="text-white font-mono font-bold">+${yieldInfo.monthlyEarnings.toFixed(2)}</div>
                       </div>
                       <div>
                          <div className="text-gray-500 text-xs mb-1">Yearly</div>
                          <div className="text-white font-mono font-bold">+${yieldInfo.yearlyEarnings.toFixed(2)}</div>
                       </div>
                    </div>
                 </div>
               )}

               <div className="flex gap-3 p-4 bg-blue-500/5 border border-blue-500/10 rounded-lg">
                  <Info className="text-blue-400 shrink-0" size={20} />
                  <p className="text-xs text-blue-200/80 leading-relaxed">
                     {isSwapRequired 
                        ? `Proton will swap your SUI to ${opportunity.symbol} via best route aggregator and deposit in one transaction.`
                        : `You are interacting directly with the ${opportunity.platform} smart contract on Sui.`
                     }
                  </p>
               </div>
             </>
          )}
        </div>

        {/* Footer Actions */}
        {step !== 'success' && (
          <div className="p-6 border-t border-white/5 bg-[#0a001a]">
             {step === 'idle' ? (
                <Button 
                   onClick={handleAction}
                   disabled={!numericAmount || numericAmount <= 0 || numericAmount > userBalance || loadingPrice}
                   className="w-full py-5 text-lg shadow-neon-cyan"
                >
                   {isSwapRequired ? `SWAP & LEND ${opportunity.symbol}` : `CONFIRM LEND`}
                </Button>
             ) : (
                <div className="space-y-3">
                   <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className={`h-full bg-gradient-to-r from-proton-pink to-proton-cyan transition-all duration-[2000ms] ${step === 'swapping' ? 'w-1/2' : 'w-full'}`} />
                   </div>
                   <div className="flex items-center justify-center gap-3 text-proton-cyan font-mono text-sm uppercase tracking-widest animate-pulse">
                      <Loader2 className="animate-spin" size={16} />
                      {step === 'swapping' ? 'Swapping Assets...' : 'Broadcasting Tx...'}
                   </div>
                </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
};