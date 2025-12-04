import { ConnectButton, useCurrentAccount } from "@mysten/dapp-kit";
import { useEffect, useState } from "react";
import { Wallet, ChevronDown, Copy, ExternalLink, LogOut, Disc } from "lucide-react";
import { useSuiClient } from "@mysten/dapp-kit";

export const WalletConnection = () => {
    const currentAccount = useCurrentAccount();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const suiClient = useSuiClient();
    const [balance, setBalance] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchBalance = async () => {
            if (!currentAccount?.address) {
                setBalance(null);
                return;
            }
            try {
                setLoading(true);
                const balance = await suiClient.getBalance({
                    owner: currentAccount.address,
                });
                setBalance(Number(balance.totalBalance) / 1_000_000_000);
            } catch (err: any) {
                setError(err.message || "Failed to fetch balance");
            } finally {
                setLoading(false);
            }
        };

        fetchBalance();
    }, [suiClient, currentAccount?.address]);

    const copyAddress = () => {
        if (currentAccount?.address) {
            navigator.clipboard.writeText(currentAccount.address);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const formatAddress = (address: string) => {
        return `${address.slice(0, 6)}...${address.slice(-4)}`;
    };

    if (currentAccount) {
        return (
            <div className="relative">
                <div className="flex items-center gap-4">
                    {/* Balance Display - Hidden on mobile, visible on medium+ */}
                    <div className="hidden md:flex flex-col items-end mr-2">
                        <span className="text-[10px] uppercase tracking-widest text-pink-400 font-bold drop-shadow-[0_0_2px_rgba(255,113,206,0.8)]">
                            Balance
                        </span>
                        {loading ? (
                            <span className="text-lg font-mono text-gray-400">Loading...</span>
                        ) : error ? (
                            <span className="text-lg font-mono text-red-400">Error</span>
                        ) : (
                            <span className="text-lg font-mono text-cyan-400 drop-shadow-[0_0_5px_rgba(1,205,254,0.6)]">
                                {balance?.toLocaleString()} SUI
                            </span>
                        )}
                    </div>

                    {/* Wallet Address Chip */}
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-2 bg-[#240046] border border-cyan-500/50 rounded-sm pl-4 pr-2 py-2 shadow-[2px_2px_0px_#01cdfe] hover:shadow-[3px_3px_0px_#01cdfe] transition-all"
                    >
                        <div className="w-2 h-2 bg-green-400 animate-pulse shadow-[0_0_5px_#05ffa1]"></div>
                        <span className="font-mono text-sm text-white tracking-widest">
                            {formatAddress(currentAccount.address)}
                        </span>
                        <ChevronDown
                            className={`w-4 h-4 ml-2 text-gray-400 transition-transform duration-200 ${
                                isDropdownOpen ? "rotate-180" : ""
                            }`}
                        />
                    </button>
                </div>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                    <div className="absolute top-full mt-2 right-0 w-72 bg-[#240046]/95 backdrop-blur-2xl border border-cyan-500/30 rounded-sm shadow-[4px_4px_0px_#01cdfe] z-50 p-4 animate-in slide-in-from-top-2 duration-200">
                        <div className="space-y-3">
                            {/* Wallet Info Card */}
                            <div className="p-3 bg-black/30 border border-cyan-500/20 rounded-sm">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-sm flex items-center justify-center">
                                        <Wallet className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 mb-1">Connected Wallet</p>
                                        <p className="text-sm font-mono text-white break-all">
                                            {formatAddress(currentAccount.address)}
                                        </p>
                                    </div>
                                </div>
                                
                                {/* Balance in Dropdown */}
                                <div className="border-t border-cyan-500/20 pt-3">
                                    <p className="text-xs text-gray-400 mb-1">Available Balance</p>
                                    {loading ? (
                                        <p className="text-lg font-mono text-gray-400">Loading...</p>
                                    ) : error ? (
                                        <p className="text-lg font-mono text-red-400">Error</p>
                                    ) : (
                                        <p className="text-2xl font-mono text-cyan-400 font-bold drop-shadow-[0_0_5px_rgba(1,205,254,0.6)]">
                                            {balance?.toFixed(2)} SUI
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                                <button
                                    onClick={copyAddress}
                                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-black/40 hover:bg-black/60 border border-cyan-500/30 rounded-sm transition-all hover:border-cyan-500/50"
                                >
                                    <Copy className="w-4 h-4 text-cyan-400" />
                                    <span className="text-sm text-white">
                                        {copied ? "Copied!" : "Copy"}
                                    </span>
                                </button>

                                <a
                                    href={`https://suiscan.xyz/mainnet/account/${currentAccount.address}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-black/40 hover:bg-black/60 border border-cyan-500/30 rounded-sm transition-all hover:border-cyan-500/50"
                                >
                                    <ExternalLink className="w-4 h-4 text-cyan-400" />
                                    <span className="text-sm text-white">Explorer</span>
                                </a>
                            </div>

                            {/* Disconnect Button */}
                            <ConnectButton
                                connectText={
                                    <div className="flex items-center justify-center gap-2">
                                        <LogOut size={14} className="text-red-400" />
                                        <span>Disconnect</span>
                                    </div>
                                }
                                style={{
                                    background: 'rgba(239, 68, 68, 0.2)',
                                    border: '1px solid rgba(239, 68, 68, 0.3)',
                                    borderRadius: '0.25rem',
                                    color: '#fecaca',
                                    fontSize: '0.875rem',
                                    fontWeight: '500',
                                    padding: '0.5rem 1rem',
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    transition: 'all 0.2s',
                                    cursor: 'pointer',
                                    fontFamily: 'monospace'
                                }}
                            />
                        </div>
                    </div>
                )}

                {/* Click Outside to Close */}
                {isDropdownOpen && (
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsDropdownOpen(false)}
                    />
                )}
            </div>
        );
    }

    // Connect Wallet Button with custom styling
    return (
        <ConnectButton
            connectText={
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontFamily: 'monospace'
                }}>
                    <Disc size={18} style={{
                        animation: 'spin-slow 2s linear infinite',
                        color: '#22d3ee'
                    }} />
                    <span style={{
                        fontWeight: '900',
                        fontStyle: 'italic',
                        color: 'white',
                        textShadow: '0 0 4px rgba(1, 205, 254, 0.8)',
                        letterSpacing: '0.05em'
                    }}>
                        CONNECT WALLET
                    </span>
                </div>
            }
            style={{
                background: '#240046',
                border: '1px solid rgba(1, 205, 254, 0.5)',
                borderRadius: '0.25rem',
                boxShadow: '2px 2px 0px #01cdfe',
                padding: '0.75rem 1.5rem',
                color: 'white',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontFamily: 'monospace',
                position: 'relative',
                overflow: 'hidden'
            }}
        />
    );
};