// Demo NFT Contract for testing Story Protocol integration
import { Address } from 'viem';

// Mock NFT contract address on Story Protocol Odyssey Testnet
// In production, you'd deploy a real ERC721 contract
export const DEMO_NFT_CONTRACT = '0x041B4F29183317Fd352AE57e331154947a5B23EF' as Address;

// Demo IP Asset IDs for the stems in our catalog
// These would come from actual Story Protocol registrations
export const DEMO_IP_ASSETS = {
  // Vocals
  'vocals-1': '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b' as Address,
  'vocals-2': '0x2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c' as Address,
  'vocals-3': '0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d' as Address,
  'vocals-4': '0x4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e' as Address,
  
  // Drums
  'drums-1': '0x5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f' as Address,
  'drums-2': '0x6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a' as Address,
  'drums-3': '0x7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b' as Address,
  'drums-4': '0x8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c' as Address,
  
  // Melody
  'melody-1': '0x9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d' as Address,
  'melody-2': '0xa0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9' as Address,
  'melody-3': '0xb1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0' as Address,
  'melody-4': '0xc2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1' as Address,
};

/**
 * Get the IP Asset ID for a stem by its ID
 */
export function getStemIPAssetId(stemId: string): Address {
  return DEMO_IP_ASSETS[stemId as keyof typeof DEMO_IP_ASSETS] || DEMO_IP_ASSETS['vocals-1'];
}

/**
 * Simulate minting a new NFT for the remix
 * In production, this would call your NFT contract's mint function
 */
export async function mintRemixNFT(
  remixData: {
    title: string;
    artists: string[];
    vibeValue: number;
  }
): Promise<{ tokenId: bigint; tokenContract: Address }> {
  console.log('🎨 Minting remix NFT...', remixData);
  
  // Simulate blockchain delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Generate a random token ID
  const tokenId = BigInt(Math.floor(Math.random() * 1000000));
  
  console.log('✅ NFT Minted! Token ID:', tokenId.toString());
  
  return {
    tokenId,
    tokenContract: DEMO_NFT_CONTRACT,
  };
}

/**
 * Check if a wallet has enough IP tokens for gas
 */
export function checkIPBalance(balance: bigint): { hasEnough: boolean; message: string } {
  const MIN_BALANCE = BigInt('1000000000000000'); // 0.001 IP
  
  if (balance < MIN_BALANCE) {
    return {
      hasEnough: false,
      message: `Need at least 0.001 IP for gas. Get testnet IP from https://faucet.story.foundation`,
    };
  }
  
  return {
    hasEnough: true,
    message: 'Sufficient balance',
  };
}
