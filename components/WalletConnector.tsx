import React from 'react';
import { Wallet, LogOut, Disc } from 'lucide-react';
import { Button } from './ui/Button';
import { WalletState } from '../types';

interface WalletConnectorProps {
  wallet: WalletState;
  onConnect: () => void;
  onDisconnect: () => void;
}

export const WalletConnector: React.FC<WalletConnectorProps> = ({ wallet, onConnect, onDisconnect }) => {
  if (wallet.isConnected && wallet.address) {
    return (
      <div className="flex items-center gap-4">
        <div className="hidden md:flex flex-col items-end mr-2">
          <span className="text-[10px] uppercase tracking-widest text-proton-pink font-bold drop-shadow-[0_0_2px_rgba(255,113,206,0.8)]">Balance</span>
          <span className="text-lg font-mono text-proton-cyan drop-shadow-[0_0_5px_rgba(1,205,254,0.6)]">{wallet.balance.toLocaleString()} SUI</span>
        </div>
        <div className="flex items-center gap-2 bg-[#240046] border border-proton-cyan/50 rounded-sm pl-4 pr-2 py-2 shadow-[2px_2px_0px_#01cdfe]">
          <div className="w-2 h-2 bg-proton-lime animate-pulse shadow-[0_0_5px_#05ffa1]"></div>
          <span className="font-mono text-sm text-white tracking-widest">
            {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
          </span>
          <button 
            onClick={onDisconnect}
            className="ml-2 p-1.5 hover:bg-red-500/20 rounded-sm group transition-colors border border-transparent hover:border-red-500/50"
            title="Disconnect"
          >
            <LogOut size={14} className="text-gray-400 group-hover:text-red-400" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <Button 
      variant="primary" 
      onClick={onConnect}
      className="group relative overflow-hidden"
    >
      <Disc size={18} className="animate-spin-slow" />
      <span className="relative z-10 font-black italic">CONNECT WALLET</span>
    </Button>
  );
};