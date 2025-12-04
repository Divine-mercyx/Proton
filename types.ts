export type Platform = 'Suilend' | 'Scallop' | 'Navi';

export interface LendingOpportunity {
  id: string;
  asset: string;
  symbol: string;
  platform: Platform;
  apy: number;
  tvl: number;
  trend: 'up' | 'down' | 'stable';
}

export interface PortfolioStats {
  totalValue: number;
  dailyEarnings: number;
  netApy: number;
}

export interface ActivePosition {
  id: string;
  asset: string;
  platform: Platform;
  amount: number;
  earnings: number;
}

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  balance: number;
}

export type SortField = 'asset' | 'platform' | 'apy' | 'tvl';
export type SortOrder = 'asc' | 'desc';

// Navi lending pool interface
export interface NaviLendingPool {
  id: number;
  coinType: string;
  symbol: string;
  decimals: number;
  supplyApr: number;
  totalSupplyUsd: number;
  totalBorrowUsd: number;
  availableLiquidityUsd: number;
}