// utils/earningsCalculator.ts

export interface YieldDisplay {
  dailyYieldPercent: number;
  weeklyYieldPercent: number;
  monthlyYieldPercent: number;
  dailyEarnings: number;
  weeklyEarnings: number;
  monthlyEarnings: number;
  yearlyEarnings: number;
  monthlyFutureValue: number;
  yearlyFutureValue: number;
}

export function calculateYieldDisplay(apy: number, amount: number = 1000): YieldDisplay {
  const apyDecimal = apy / 100;
  
  // To keep APY consistent with simple interest approximation for short terms in display,
  // we use simple division for earnings estimates as is common in DeFi UI, 
  // but offer compounded logic for future values if needed.
  // The provided logic mixed compounding for percent but simple for earnings. 
  // I will implement exactly as requested for consistency with the prompt.

  const results = {
    // Percentages (Compounded daily logic from prompt)
    dailyYieldPercent: (Math.pow(1 + apyDecimal, 1/365) - 1) * 100,
    weeklyYieldPercent: (Math.pow(1 + apyDecimal, 7/365) - 1) * 100,
    monthlyYieldPercent: (Math.pow(1 + apyDecimal, 30/365) - 1) * 100,
    
    // Earnings for given amount (Simple interest logic from prompt)
    dailyEarnings: amount * (apyDecimal / 365),
    weeklyEarnings: amount * (apyDecimal / 52),
    monthlyEarnings: amount * (apyDecimal / 12),
    yearlyEarnings: amount * apyDecimal,
    
    // Future values (Compounded logic from prompt)
    monthlyFutureValue: amount * Math.pow(1 + apyDecimal/365, 30),
    yearlyFutureValue: amount * Math.pow(1 + apyDecimal/365, 365),
  };
  
  return results;
}