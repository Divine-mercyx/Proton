import { LendingOpportunity, PortfolioStats, ActivePosition } from './types';

export const MOCK_OPPORTUNITIES: LendingOpportunity[] = [
  { id: '1', asset: 'Sui', symbol: 'SUI', platform: 'Suilend', apy: 12.4, tvl: 45000000, trend: 'up' },
  { id: '2', asset: 'USDC', symbol: 'USDC', platform: 'Scallop', apy: 18.2, tvl: 89000000, trend: 'up' },
  { id: '3', asset: 'Sui', symbol: 'SUI', platform: 'Navi', apy: 11.8, tvl: 32000000, trend: 'down' },
  { id: '4', asset: 'Tether', symbol: 'USDT', platform: 'Suilend', apy: 14.5, tvl: 12000000, trend: 'stable' },
  { id: '5', asset: 'Cetus', symbol: 'CETUS', platform: 'Navi', apy: 45.2, tvl: 5000000, trend: 'up' },
  { id: '6', asset: 'USDC', symbol: 'USDC', platform: 'Suilend', apy: 16.9, tvl: 67000000, trend: 'down' },
  { id: '7', asset: 'Wormhole', symbol: 'wETH', platform: 'Scallop', apy: 4.5, tvl: 15000000, trend: 'stable' },
];

export const MOCK_PORTFOLIO: PortfolioStats = {
  totalValue: 12450.80,
  dailyEarnings: 4.25,
  netApy: 12.8
};

export const MOCK_POSITIONS: ActivePosition[] = [
  { id: 'p1', asset: 'SUI', platform: 'Suilend', amount: 5000, earnings: 124.5 },
  { id: 'p2', asset: 'USDC', platform: 'Scallop', amount: 2500, earnings: 89.2 },
];

export const PLATFORM_COLORS = {
  Suilend: 'text-cyan-400 border-cyan-400/50 bg-cyan-400/10 shadow-[0_0_10px_rgba(1,205,254,0.1)]',
  Scallop: 'text-pink-400 border-pink-400/50 bg-pink-400/10 shadow-[0_0_10px_rgba(255,113,206,0.1)]',
  Navi: 'text-lime-400 border-lime-400/50 bg-lime-400/10 shadow-[0_0_10px_rgba(5,255,161,0.1)]',
};

export const PROTOCOL_DETAILS = {
  Suilend: {
    name: 'Suilend',
    description: 'Suilend is the premier lending protocol on Sui, built by the team behind Solend. It features isolated pools, dynamic interest rates, and lightning-fast execution speed.',
    tvl: '$240M',
    auditedBy: 'OtterSec',
    website: 'suilend.fi',
    stats: { users: '12.5K', supply: '$180M', borrow: '$60M' }
  },
  Scallop: {
    name: 'Scallop',
    description: 'Scallop is a next-generation money market on Sui emphasizing institutional-grade security and user-friendly interfaces. It offers zero-fee flash loans and high-yield staking.',
    tvl: '$185M',
    auditedBy: 'MoveBit',
    website: 'scallop.io',
    stats: { users: '8.2K', supply: '$140M', borrow: '$45M' }
  },
  Navi: {
    name: 'Navi Protocol',
    description: 'Navi is the first native one-stop liquidity protocol on Sui. It enables users to lend and borrow assets with industry-leading capital efficiency and recursive leverage strategies.',
    tvl: '$150M',
    auditedBy: 'OtterSec',
    website: 'naviprotocol.io',
    stats: { users: '15.1K', supply: '$110M', borrow: '$40M' }
  }
};