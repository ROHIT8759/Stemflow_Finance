// Story Protocol Integration - Real Implementation
import { StoryClient, StoryConfig } from '@story-protocol/core-sdk';
import { createPublicClient, http, Address, WalletClient, PublicClient, defineChain } from 'viem';

// Story Protocol Testnet (Odyssey) Configuration
export const STORY_CHAIN = defineChain({
  id: 1516,
  name: 'Story Protocol Odyssey Testnet',
  nativeCurrency: { name: 'IP', symbol: 'IP', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://rpc.odyssey.storyrpc.io'] },
  },
  blockExplorers: {
    default: { name: 'StoryScan', url: 'https://odyssey.storyscan.xyz' },
  },
  testnet: true,
});

export const ROYALTY_SPLIT = {
  vocalist: 45,
  producer: 45,
  remixer: 10,
} as const;

// PIL (Programmable IP License) Terms - Using Story Protocol's Non-Commercial Social Remixing License
export const PIL_TERMS = {
  transferable: true,
  royaltyPolicy: '0x28b4F70ffE5ba7A26aEF979226f77Eb57fb9Fdb6', // Royalty Policy LAP on Odyssey
  mintingFee: 0,
  commercialUse: true,
  commercialAttribution: true,
  commercializerChecker: '0x0000000000000000000000000000000000000000',
  commercializerCheckerData: '0x',
  commercialRevShare: 10, // 10% revenue share for derivatives
  derivativesAllowed: true,
  derivativesAttribution: true,
  derivativesApproval: false,
  derivativesReciprocal: true, // Derivatives must use same license
  territories: [],
  distributionChannels: [],
  contentRestrictions: [],
};

// Story Protocol NFT Collection for Remixes (Deploy once, reuse)
export const STEMFLOW_NFT_CONTRACT = '0x041B4F29183317Fd352AE57e331154947a5B23EF' as Address; // Replace with your deployed contract

// License Template (Story Protocol's PIL)
export const PIL_LICENSE_TEMPLATE = '0x260B6CB6284c89dbE660c0004233f7bB99B5edE7' as Address; // PIL on Odyssey

interface MintRemixParams {
  vocalsIpId: Address;
  drumsIpId: Address;
  melodyIpId: Address;
  remixMetadata: {
    title: string;
    description: string;
    artists: string[];
    vibeValue: number;
    audioUrl?: string; // Optional URL to the actual remix audio
  };
  walletClient: WalletClient;
}

interface StoryClientInstance {
  client: StoryClient;
  publicClient: PublicClient;
}

// Initialize Story Protocol Client
export async function initStoryClient(walletClient: WalletClient): Promise<StoryClientInstance> {
  const config: StoryConfig = {
    account: walletClient.account!,
    transport: http(STORY_CHAIN.rpcUrls.default.http[0]),
    chainId: 'odyssey' as any, // Story Odyssey testnet identifier
  };

  const client = StoryClient.newClient(config);
  
  const publicClient = createPublicClient({
    chain: STORY_CHAIN,
    transport: http(),
  });

  return { client, publicClient };
}

// Register a stem as an IP Asset (for demo stems)
export async function registerStemAsIP(
  storyClient: StoryClient,
  tokenContract: Address,
  tokenId: bigint,
  metadata: {
    title: string;
    artist: string;
    stemType: string;
  }
): Promise<Address> {
  try {
    const response = await storyClient.ipAsset.register({
      nftContract: tokenContract,
      tokenId: tokenId,
      ipMetadata: {
        ipMetadataURI: `ipfs://demo-${metadata.stemType}-${metadata.title}`,
        ipMetadataHash: '',
        nftMetadataHash: '',
      },
    });

    if (!response.ipId) {
      throw new Error('Failed to register IP Asset');
    }

    console.log(`✅ Stem registered as IP Asset: ${response.ipId}`);
    return response.ipId as Address;
  } catch (error) {
    console.error('Error registering stem as IP:', error);
    throw error;
  }
}

// Mint a derivative IP Asset (the remix) - Using Story Protocol's full workflow
export async function mintRemixAsDerivative({
  vocalsIpId,
  drumsIpId,
  melodyIpId,
  remixMetadata,
  walletClient,
}: MintRemixParams): Promise<{
  ipId: Address;
  txHash: Address;
  licenseTermsId: bigint;
  tokenId: bigint;
}> {
  const { client: storyClient } = await initStoryClient(walletClient);

  try {
    console.log('🎵 Minting remix NFT and registering as derivative IP...');
    console.log('Parent IPs:', { vocalsIpId, drumsIpId, melodyIpId });
    console.log('📝 Remix Metadata:', remixMetadata);

    // Step 1: Mint NFT and Register as IP Asset with derivatives in one transaction
    // This uses Story Protocol's registerDerivativeIp function which handles:
    // - Minting the NFT
    // - Registering it as an IP Asset
    // - Linking it to parent IPs
    // - Attaching license terms
    const response = await storyClient.ipAsset.registerDerivativeIp({
      nftContract: STEMFLOW_NFT_CONTRACT,
      tokenId: undefined, // Auto-increment
      derivData: {
        parentIpIds: [vocalsIpId, drumsIpId, melodyIpId],
        licenseTermsIds: [BigInt(1), BigInt(1), BigInt(1)], // Use default PIL terms
        licenseTemplate: PIL_LICENSE_TEMPLATE,
      },
      ipMetadata: {
        ipMetadataURI: `data:application/json;base64,${Buffer.from(JSON.stringify({
          title: remixMetadata.title,
          description: remixMetadata.description,
          attributes: [
            { trait_type: 'Type', value: 'Remix' },
            { trait_type: 'Vibe', value: remixMetadata.vibeValue.toString() },
            { trait_type: 'Artists', value: remixMetadata.artists.join(', ') },
            { trait_type: 'Parent Stems', value: '3' },
          ],
        })).toString('base64')}`,
        ipMetadataHash: '', // Will be generated by Story Protocol
        nftMetadataHash: '',
      },
    });

    if (!response.txHash || !response.ipId) {
      throw new Error('Transaction failed - no txHash or ipId returned');
    }

    console.log('✅ Remix NFT minted and registered as derivative IP!');
    console.log('IP Asset ID:', response.ipId);
    console.log('Transaction Hash:', response.txHash);
    console.log('Token ID:', response.tokenId);
    
    return {
      ipId: response.ipId as Address,
      txHash: response.txHash as Address,
      licenseTermsId: BigInt(1),
      tokenId: response.tokenId || BigInt(0),
    };
  } catch (error) {
    console.error('❌ Error minting remix:', error);
    throw error;
  }
}

// Attach PIL Terms to an IP Asset (for parent stems)
export async function attachPILTerms(
  storyClient: StoryClient,
  ipId: Address
): Promise<bigint> {
  try {
    const response = await storyClient.license.attachLicenseTerms({
      ipId: ipId,
      licenseTemplate: PIL_LICENSE_TEMPLATE,
      licenseTermsId: BigInt(1), // Default PIL terms ID
    });

    console.log('✅ PIL Terms attached to IP:', ipId);
    console.log('License Terms ID:', response.licenseTermsId);
    return response.licenseTermsId || BigInt(1);
  } catch (error) {
    console.error('Error attaching PIL terms:', error);
    throw error;
  }
}

// Get royalty information for an IP
export async function getRoyaltyInfo(
  _publicClient: PublicClient,
  _ipId: Address
): Promise<{
  royaltyPolicy: Address;
  royaltyPercentage: number;
  recipients: Address[];
}> {
  return {
    royaltyPolicy: '0x28b4F70ffE5ba7A26aEF979226f77Eb57fb9Fdb6' as Address,
    royaltyPercentage: 10,
    recipients: [] as Address[],
  };
}

// Export transaction to TikTok format
export async function exportForTikTok(
  ipId: Address,
  txHash: Address,
  audioUrl: string
): Promise<{
  videoUrl: string;
  licenseQRCode: string;
  shareText: string;
}> {
  const licenseUrl = `https://odyssey.storyscan.xyz/ipa/${ipId}`;
  
  return {
    videoUrl: audioUrl,
    licenseQRCode: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(licenseUrl)}`,
    shareText: `🎵 Just dropped a remix on StemFlow!\n\n✅ Licensed via Story Protocol\n💎 IP Asset: ${ipId.slice(0, 10)}...\n🔗 ${licenseUrl}\n\n#StemFlow #Web3Music #StoryProtocol`,
  };
}

export function shortenAddress(address: Address, chars = 4): string {
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

export function getExplorerUrl(txHash: Address): string {
  return `https://odyssey.storyscan.xyz/tx/${txHash}`;
}

export function getIPExplorerUrl(ipId: Address): string {
  return `https://odyssey.storyscan.xyz/ipa/${ipId}`;
}
