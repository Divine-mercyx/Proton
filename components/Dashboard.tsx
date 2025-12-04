import React, { useState, useEffect, useMemo } from 'react';
import { 
  ArrowUpRight, ArrowDownRight, Search, 
  TrendingUp, Wallet, Activity, ArrowUpDown, RefreshCw, Clock, ExternalLink, ShieldCheck, Layers, Briefcase, ChevronRight, ChevronLeft
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Button } from './ui/Button';
import { LendModal } from './LendModal';
import { MOCK_POSITIONS, PROTOCOL_DETAILS } from '../constants';
import { LendingOpportunity, WalletState, SortField, SortOrder, Platform } from '../types';
import { DataService } from '../services/DataService';
import { SuilendLogo, ScallopLogo, NaviLogo } from './ui/Icons';

interface DashboardProps {
  wallet: WalletState;
}

export const Dashboard: React.FC<DashboardProps> = ({ wallet }) => {
  const [opportunities, setOpportunities] = useState<LendingOpportunity[]>([]);
  const [suiPrice, setSuiPrice] = useState<number>(0);
  const [isRefreshing, setIsRefreshing] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAsset, setSelectedAsset] = useState<LendingOpportunity | null>(null);
  const [activeProtocol, setActiveProtocol] = useState<Platform | 'All'>('All');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const [sortConfig, setSortConfig] = useState<{field: SortField, order: SortOrder}>({
    field: 'apy',
    order: 'desc'
  });

  const fetchData = async () => {
    setIsRefreshing(true);
    try {
      const [rates, price] = await Promise.all([
        DataService.getLendingRates(),
        DataService.getSuiPrice()
      ]);
      setOpportunities(rates);
      setSuiPrice(price);
      setLastUpdated(new Date());
    } catch (e) {
      console.error(e);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeProtocol, sortConfig]);

  const handleSort = (field: SortField) => {
    setSortConfig(prev => ({
      field,
      order: prev.field === field && prev.order === 'desc' ? 'asc' : 'desc'
    }));
  };

  const filteredData = useMemo(() => {
    let data = [...opportunities];
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      data = data.filter(item => item.asset.toLowerCase().includes(lower) || item.symbol.toLowerCase().includes(lower));
    }
    if (activeProtocol !== 'All') {
      data = data.filter(item => item.platform === activeProtocol);
    }
    data.sort((a, b) => {
      const modifier = sortConfig.order === 'asc' ? 1 : -1;
      if (typeof a[sortConfig.field] === 'string') return (a[sortConfig.field] as string).localeCompare(b[sortConfig.field] as string) * modifier;
      return ((a[sortConfig.field] as number) - (b[sortConfig.field] as number)) * modifier;
    });
    return data;
  }, [searchTerm, sortConfig, opportunities, activeProtocol]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const currentProtocol = activeProtocol !== 'All' ? PROTOCOL_DETAILS[activeProtocol as keyof typeof PROTOCOL_DETAILS] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-slide-up pb-24">
      
      {/* Top Bar */}
      <div className="flex flex-wrap justify-between items-center text-xs font-mono text-gray-400 border-b border-white/5 pb-4 gap-4">
        <div className="flex items-center gap-4">
            <span className={`flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 ${isRefreshing ? 'animate-pulse' : ''}`}>
                <span className={`w-2 h-2 rounded-full ${isRefreshing ? 'bg-yellow-400' : 'bg-proton-lime'}`}></span>
                {isRefreshing ? 'SYNCING DATA...' : 'SYSTEM ONLINE'}
            </span>
            <span className="hidden sm:inline">SUI: <span className="text-white font-bold">${suiPrice.toFixed(2)}</span></span>
        </div>
        <div className="flex items-center gap-3">
            <Clock size={12} />
            <span>LAST SYNC: {lastUpdated.toLocaleTimeString()}</span>
            <button onClick={fetchData} className="p-1.5 rounded hover:bg-white/10 text-proton-cyan transition-colors">
                <RefreshCw size={12} className={isRefreshing ? 'animate-spin' : ''} />
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Main Content Area */}
        <div className="lg:col-span-3 space-y-6 order-2 lg:order-1">
          
          {/* Dashboard Header / Protocol Detail */}
          {activeProtocol === 'All' ? (
             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-slide-up">
                <div>
                   <h1 className="text-3xl font-black italic text-white uppercase tracking-tighter mb-1">Aggregated Markets</h1>
                   <p className="text-gray-400 text-sm font-mono">Real-time rates across all major Sui protocols.</p>
                </div>
                <div className="relative group w-full sm:w-auto">
                   <Search className="absolute left-3 top-2.5 text-gray-500 group-focus-within:text-proton-cyan transition-colors" size={16} />
                   <input 
                     type="text" 
                     placeholder="Filter assets..." 
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                     className="bg-[#0a001a] border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-proton-cyan focus:outline-none w-full sm:w-64 font-mono transition-all"
                   />
                </div>
             </div>
          ) : currentProtocol && (
             <div className="bg-gradient-to-r from-[#240046] to-[#150530] border border-white/10 rounded-xl p-8 relative overflow-hidden shadow-2xl animate-slide-up">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                   {activeProtocol === 'Suilend' && <SuilendLogo className="w-64 h-64" />}
                   {activeProtocol === 'Scallop' && <ScallopLogo className="w-64 h-64" />}
                   {activeProtocol === 'Navi' && <NaviLogo className="w-64 h-64" />}
                </div>
                
                <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                   <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-4">
                         <div className="p-3 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                            {activeProtocol === 'Suilend' && <SuilendLogo className="w-10 h-10" />}
                            {activeProtocol === 'Scallop' && <ScallopLogo className="w-10 h-10" />}
                            {activeProtocol === 'Navi' && <NaviLogo className="w-10 h-10" />}
                         </div>
                         <div>
                            <h2 className="text-3xl font-black italic text-white uppercase tracking-wide">{currentProtocol.name}</h2>
                            <a href={`https://${currentProtocol.website}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-proton-cyan hover:underline font-mono">
                               {currentProtocol.website} <ExternalLink size={10} />
                            </a>
                         </div>
                      </div>
                      <p className="text-gray-300 text-sm leading-relaxed max-w-xl">{currentProtocol.description}</p>
                      <div className="flex items-center gap-2 text-xs font-mono text-gray-500 bg-white/5 w-fit px-3 py-1 rounded-full border border-white/5">
                         <ShieldCheck size={12} className="text-proton-lime" />
                         AUDIT: <span className="text-white font-bold">{currentProtocol.auditedBy}</span>
                      </div>
                   </div>

                   <div className="grid grid-cols-2 gap-x-8 gap-y-4 border-l border-white/10 pl-8">
                      <div>
                         <div className="text-gray-500 text-xs font-bold uppercase tracking-wider">TVL</div>
                         <div className="text-2xl font-mono font-bold text-white">{currentProtocol.tvl}</div>
                      </div>
                      <div>
                         <div className="text-gray-500 text-xs font-bold uppercase tracking-wider">Supplied</div>
                         <div className="text-lg font-mono text-proton-lime">{currentProtocol.stats.supply}</div>
                      </div>
                      <div>
                         <div className="text-gray-500 text-xs font-bold uppercase tracking-wider">Users</div>
                         <div className="text-lg font-mono text-white">{currentProtocol.stats.users}</div>
                      </div>
                      <div>
                         <div className="text-gray-500 text-xs font-bold uppercase tracking-wider">Borrowed</div>
                         <div className="text-lg font-mono text-proton-pink">{currentProtocol.stats.borrow}</div>
                      </div>
                   </div>
                </div>
             </div>
          )}

          {/* Rates Table */}
          <div className="bg-[#150530]/40 border border-white/5 backdrop-blur-md rounded-xl overflow-hidden shadow-lg min-h-[400px] flex flex-col">
            {opportunities.length === 0 ? (
                <div className="flex flex-col items-center justify-center flex-1 text-proton-cyan font-mono animate-pulse">
                   <div className="w-12 h-12 border-4 border-proton-cyan border-t-transparent rounded-full animate-spin mb-4"></div>
                   INITIALIZING DATA FEED...
                </div>
            ) : (
            <>
            <div className="overflow-x-auto flex-1">
              <table className="w-full">
                <thead>
                  <tr className="bg-white/5 text-left border-b border-white/5">
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest cursor-pointer hover:text-white" onClick={() => handleSort('asset')}>Asset</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest cursor-pointer hover:text-white" onClick={() => handleSort('platform')}>Protocol</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right cursor-pointer hover:text-white" onClick={() => handleSort('apy')}>APY</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right cursor-pointer hover:text-white" onClick={() => handleSort('tvl')}>Liquidity</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {paginatedData.map((item, index) => (
                    <tr 
                      key={item.id} 
                      className="group hover:bg-white/5 transition-colors"
                      style={{ animation: `slideUpFade 0.3s ease-out forwards ${index * 0.05}s`, opacity: 0 }}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#1e1b2e] border border-white/10 flex items-center justify-center text-xs font-bold text-white shadow-lg group-hover:border-proton-cyan transition-colors">
                            {item.symbol[0]}
                          </div>
                          <div>
                            <div className="font-bold text-white">{item.asset}</div>
                            <div className="text-xs text-gray-500 font-mono">{item.symbol}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                         <div className="flex items-center gap-2">
                            {item.platform === 'Suilend' && <SuilendLogo className="w-4 h-4" />}
                            {item.platform === 'Scallop' && <ScallopLogo className="w-4 h-4" />}
                            {item.platform === 'Navi' && <NaviLogo className="w-4 h-4" />}
                            <span className="text-sm text-gray-300">{item.platform}</span>
                         </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-2">
                          <span className={`font-mono font-bold text-lg ${item.trend === 'up' ? 'text-proton-lime' : item.trend === 'down' ? 'text-red-400' : 'text-gray-300'}`}>
                            {item.apy}%
                          </span>
                          {item.trend === 'up' ? <ArrowUpRight size={14} className="text-proton-lime" /> : <div className="w-3" />}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right font-mono text-sm text-gray-400">
                        ${(item.tvl / 1000000).toFixed(2)}M
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setSelectedAsset(item)}
                          className="px-4 py-1 h-8 text-xs hover:bg-proton-cyan hover:text-[#10002b] border-white/20"
                        >
                          LEND
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredData.length === 0 && !isRefreshing && (
                 <div className="p-8 text-center text-gray-500 font-mono text-sm">No assets match your filter.</div>
              )}
            </div>
            
            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="border-t border-white/5 p-4 flex items-center justify-between bg-[#0a001a]/30">
                    <button 
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="p-2 rounded-lg hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent text-gray-400 hover:text-white transition-colors"
                    >
                        <ChevronLeft size={18} />
                    </button>
                    
                    <div className="flex items-center gap-2">
                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                            // Logic to show rolling window of pages if lots of pages, simple for now
                            let pageNum = i + 1;
                            if (totalPages > 5 && currentPage > 3) {
                                pageNum = currentPage - 2 + i;
                                if (pageNum > totalPages) pageNum -= (pageNum - totalPages);
                            }
                            
                            // Adjust if near end
                            if(pageNum > totalPages) return null;

                            return (
                                <button
                                    key={pageNum}
                                    onClick={() => setCurrentPage(pageNum)}
                                    className={`w-8 h-8 rounded-lg text-xs font-bold font-mono transition-all ${
                                        currentPage === pageNum 
                                            ? 'bg-proton-cyan text-[#10002b] shadow-[0_0_10px_rgba(1,205,254,0.3)]' 
                                            : 'text-gray-500 hover:bg-white/5 hover:text-white'
                                    }`}
                                >
                                    {pageNum}
                                </button>
                            );
                        })}
                        {totalPages > 5 && currentPage < totalPages - 2 && <span className="text-gray-600">...</span>}
                    </div>

                    <button 
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className="p-2 rounded-lg hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent text-gray-400 hover:text-white transition-colors"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>
            )}
            </>
            )}
          </div>
        </div>

        {/* Right Sidebar - Navigation & Stats */}
        <div className="space-y-6 order-1 lg:order-2">
          
          {/* Protocol Selector */}
          <div className="bg-[#150530]/60 border border-white/10 rounded-xl p-1 backdrop-blur-md overflow-hidden">
             <div className="px-4 py-3 border-b border-white/5">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                   <Layers size={14} className="text-proton-cyan" /> Protocol Filter
                </h3>
             </div>
             <div className="p-2 space-y-1">
                <button 
                  onClick={() => setActiveProtocol('All')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${activeProtocol === 'All' ? 'bg-proton-cyan/20 border border-proton-cyan/50 text-white shadow-[0_0_15px_rgba(1,205,254,0.1)]' : 'hover:bg-white/5 text-gray-400 border border-transparent'}`}
                >
                   <div className={`w-2 h-2 rounded-full ${activeProtocol === 'All' ? 'bg-proton-cyan' : 'bg-gray-600'}`}></div>
                   <span className="text-sm font-bold">All Markets</span>
                   {activeProtocol === 'All' && <ChevronRight size={14} className="ml-auto text-proton-cyan" />}
                </button>
                
                {['Suilend', 'Scallop', 'Navi'].map(proto => (
                  <button 
                    key={proto}
                    onClick={() => setActiveProtocol(proto as Platform)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group ${activeProtocol === proto ? 'bg-white/10 border border-white/20 text-white' : 'hover:bg-white/5 text-gray-400 border border-transparent'}`}
                  >
                     <div className="opacity-80 group-hover:opacity-100 transition-opacity">
                        {proto === 'Suilend' && <SuilendLogo className="w-5 h-5" />}
                        {proto === 'Scallop' && <ScallopLogo className="w-5 h-5" />}
                        {proto === 'Navi' && <NaviLogo className="w-5 h-5" />}
                     </div>
                     <span className="text-sm font-medium">{proto}</span>
                     {activeProtocol === proto && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-proton-pink animate-pulse"></div>}
                  </button>
                ))}
             </div>
          </div>

          {/* User Portfolio Mini */}
          <div className="bg-gradient-to-br from-[#150530] to-[#240046] border border-white/10 rounded-xl p-5 shadow-lg relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-proton-pink/5 rounded-full blur-2xl group-hover:bg-proton-pink/10 transition-all"></div>
             
             <div className="flex items-center justify-between mb-4 relative z-10">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                   <Briefcase size={14} className="text-proton-pink" /> Portfolio
                </h3>
                <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white font-mono">LIVE</span>
             </div>
             
             <div className="space-y-4 relative z-10">
                <div>
                   <div className="text-sm text-gray-400 mb-1">Total Balance</div>
                   <div className="text-2xl font-mono font-bold text-white">$12,450.80</div>
                </div>
                
                <div className="bg-white/5 rounded-lg p-3 border border-white/5">
                   <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gray-400">Daily Yield</span>
                      <span className="text-sm font-mono text-proton-lime font-bold">+$4.25</span>
                   </div>
                   <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                      <div className="h-full w-[70%] bg-gradient-to-r from-proton-pink to-proton-cyan"></div>
                   </div>
                </div>

                <div className="pt-2 border-t border-white/5 space-y-2">
                   {MOCK_POSITIONS.slice(0, 2).map(pos => (
                      <div key={pos.id} className="flex justify-between items-center text-xs">
                         <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-proton-cyan"></div>
                            <span className="text-white font-bold">{pos.asset}</span>
                         </div>
                         <span className="text-gray-400 font-mono">${pos.amount.toLocaleString()}</span>
                      </div>
                   ))}
                </div>
                
                <Button variant="ghost" size="sm" className="w-full text-xs border border-white/10 hover:border-proton-pink text-proton-pink">
                   VIEW ANALYTICS
                </Button>
             </div>
          </div>
          
          {/* Chart Widget (Visual) */}
          <div className="bg-[#150530]/40 border border-white/10 rounded-xl p-5">
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Yield History (7d)</h3>
             <div className="h-24">
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={[{v:12},{v:15},{v:13},{v:18},{v:22},{v:20},{v:25}]}>
                      <Bar dataKey="v" fill="#01cdfe" radius={[2,2,0,0]} opacity={0.6} />
                   </BarChart>
                </ResponsiveContainer>
             </div>
          </div>

        </div>
      </div>

      <LendModal 
        opportunity={selectedAsset} 
        isOpen={!!selectedAsset} 
        onClose={() => setSelectedAsset(null)}
        userBalance={wallet.balance}
        tokenPrice={selectedAsset?.symbol === 'SUI' ? suiPrice : 1}
      />
    </div>
  );
};