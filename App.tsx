import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { LandingPage } from './components/LandingPage';
import { WalletConnector } from './components/WalletConnector';
import { WalletState } from './types';
import { ProtonLogo } from './components/ui/Icons';
import { WalletConnection } from './components/WalletConnection';
import { useCurrentAccount } from '@mysten/dapp-kit';
import { useSuiClient } from "@mysten/dapp-kit";

const App: React.FC = () => {
  const currentAccount = useCurrentAccount();
  const suiClient = useSuiClient();
  const [wallet, setWallet] = useState<WalletState>({
    isConnected: false,
    address: null,
    balance: 0
  });

  const [isLoading, setIsLoading] = useState(true);

  // Fetch real wallet balance
  useEffect(() => {
    const fetchBalance = async () => {
      if (!currentAccount?.address) {
        // Reset wallet state when disconnected
        setWallet({
          isConnected: false,
          address: null,
          balance: 0
        });
        return;
      }

      try {
        const balanceResponse = await suiClient.getBalance({
          owner: currentAccount.address,
        });
        const balance = Number(balanceResponse.totalBalance) / 1_000_000_000;
        
        setWallet({
          isConnected: true,
          address: currentAccount.address,
          balance: balance
        });
      } catch (err) {
        console.error("Failed to fetch balance", err);
        // Even if balance fetch fails, we still consider wallet connected
        setWallet({
          isConnected: true,
          address: currentAccount.address,
          balance: 0
        });
      }
    };

    fetchBalance();
  }, [currentAccount?.address, suiClient]);

  useEffect(() => {
    // Simulate initial system check
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id: string) => {
    if (wallet.isConnected) return; // Don't scroll if in dashboard
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#10002b] flex flex-col items-center justify-center font-mono">
        <div className="relative w-40 h-40 flex items-center justify-center">
           <ProtonLogo className="w-32 h-32 animate-pulse" />
           <div className="absolute inset-0 border-4 border-proton-cyan/20 rounded-full animate-spin-slow"></div>
        </div>
        <p className="mt-8 text-proton-cyan font-bold tracking-widest animate-pulse text-xl">INITIALIZING UPLINK...</p>
        <p className="mt-2 text-proton-pink text-xs font-mono">ESTABLISHING CONNECTION TO SUI RPC</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative flex flex-col">
      {/* CRT Overlay */}
      <div className="scanlines"></div>

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 w-full backdrop-blur-xl border-b border-white/5 bg-[#10002b]/80 shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.location.reload()}>
              <ProtonLogo className="w-10 h-10 group-hover:rotate-12 transition-transform duration-500" />
              <span className="text-2xl font-black italic tracking-tighter text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">PROTON</span>
            </div>

            {/* Nav Items (Only visible on Landing) */}
            {!wallet.isConnected && (
                <div className="hidden md:flex items-center gap-8">
                    {['Features', 'Stats', 'FAQ'].map((item) => (
                        <button 
                            key={item}
                            onClick={() => scrollToSection(item.toLowerCase())}
                            className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors hover:drop-shadow-[0_0_5px_#fff]"
                        >
                            {item}
                        </button>
                    ))}
                </div>
            )}

            {/* Wallet Action */}
            <WalletConnection />
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="relative z-0 flex-grow">
        {currentAccount ? (
          <Dashboard wallet={wallet} />
        ) : (
          <LandingPage onConnect={() => {}} />
        )}
      </div>

    </div>
  );
};

export default App;