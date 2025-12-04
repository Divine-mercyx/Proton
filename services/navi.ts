/**
 * Navi lending service with Cetus Aggregator SDK integration
 */

import { AggregatorClient } from '@cetusprotocol/aggregator-sdk';
import { Transaction } from '@mysten/sui/transactions';
import BN from 'bn.js';

const COIN_TYPES: Record<string, string> = {
  SUI: "0x2::sui::SUI",
  USDC: "0x5d4b302506645c37ff133b98c4b50a5ae14841659738d6d733d59d0d217a93bf::coin::COIN",
  IKA: "0x7262fb2f7a3a14c888c438a3cd9b912469a58cf60f367352c46584262e8299aa::ika::IKA",
  WAL: "0x62467b3eb8d2ad9562c88ddfc0ea4fc9e12e0e0d83fecf5a6f4f6733bb3eb6cf::wal::WAL",
  CETUS: "0x06864a6f921804860930db6ddbe2e16acdf8504eff3937f55d23dd2e709e09a3::cetus::CETUS",
};

// Initialize Cetus Aggregator Client
const cetusClient = new AggregatorClient({});

export async function lendWithNaviViaCetus(
  signer: any,
  targetAssetType: string,
  suiAmountBaseUnits: bigint,
  slippagePercentage = 0.5
) {
  try {
    console.log(`Cetus swap: ${suiAmountBaseUnits} SUI -> ${targetAssetType}`);

        // Initialize Cetus client WITH signer
    const cetusClient = new AggregatorClient({ signer: signer });

    // Convert bigint to BN for Cetus SDK
    const amount = new BN(suiAmountBaseUnits.toString());
    
    // Get best router swap result from aggregator service
    const routers = await cetusClient.findRouters({
      from: COIN_TYPES.SUI,
      target: targetAssetType,
      amount: amount,
      byAmountIn: true, // true means fix input amount
    });

    // Add proper validation for routers response
    if (!routers) {
      throw new Error('No routes found for the swap - routers is undefined');
    }
    
    if (!routers.routes || routers.routes.length === 0) {
      throw new Error('No routes found for the swap - routes array is empty');
    }

    // Create transaction block
    const txb = new Transaction();

    // Perform fast router swap (as shown in documentation)
    await cetusClient.fastRouterSwap({
      routers: routers,
      txb: txb,
      slippage: slippagePercentage / 100, // Convert percentage to decimal
    });

    // Sign & execute transaction
    console.log('Signing transaction block from Cetus...');
    // Use the signer object properly
    const result = await signer.signAndExecuteTransaction({
      transactionBlock: txb,
    });

    console.log('Swap tx digest:', result.digest);
    return {
      success: true,
      swapTx: result.digest,
      estimatedOutput: routers.amountOut?.toString() || null,
      token: targetAssetType,
    };

  } catch (err: any) {
    console.error('Cetus swap error', err);
    throw new Error(`swap failed`);
  }
}