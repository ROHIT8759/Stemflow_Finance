# 🎯 Story Protocol Integration Guide

## Overview

StemFlow uses Story Protocol to register music remixes as derivative IP assets with automatic royalty distribution. This guide explains how the integration works and how to test it.

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    StemFlow UI                          │
│  (User selects vocals, drums, melody + adjusts vibe)   │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│              Click "Drop" Button                        │
│  (Triggers Story Protocol minting workflow)             │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│          Step 1: Mint Remix NFT                         │
│  Contract: 0x041B4F29183317Fd352AE57e331154947a5B23EF  │
│  (ERC-721 token representing the remix)                 │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│    Step 2: Register as Derivative IP Asset              │
│  SDK: storyClient.ipAsset.registerDerivative()          │
│  Parents: [vocalsIP, drumsIP, melodyIP]                 │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│      Step 3: Attach PIL License Terms                   │
│  Royalty Split: 45% / 45% / 10%                         │
│  Terms: Commercial use allowed, derivatives allowed     │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│           Transaction Confirmed ✅                       │
│  View on StoryScan: https://odyssey.storyscan.xyz       │
└─────────────────────────────────────────────────────────┘
```

## Key Components

### 1. **story-protocol.ts** - Core Integration

Location: `src/lib/story-protocol.ts`

**Functions:**

- `initStoryClient()` - Initialize Story Protocol SDK
- `registerStemAsIP()` - Register individual stems as IP assets
- `mintRemixAsDerivative()` - Register remix with parent IPs
- `attachPILTerms()` - Attach Programmable IP License
- `getRoyaltyInfo()` - Query royalty distribution
- `exportForTikTok()` - Generate shareable content

### 2. **demo-nft.ts** - NFT Contract Helper

Location: `src/lib/demo-nft.ts`

**Functions:**

- `getStemIPAssetId()` - Get IP Asset ID for a stem
- `mintRemixNFT()` - Mint new ERC-721 token for remix
- `checkIPBalance()` - Verify user has gas tokens

**Constants:**

```typescript
DEMO_NFT_CONTRACT = "0x041B4F29183317Fd352AE57e331154947a5B23EF";
DEMO_IP_ASSETS = {
  "vocals-1": "0x1a2b3c4d...",
  "drums-1": "0x5e6f7a8b...",
  "melody-1": "0x9c0d1e2f...",
  // ... 12 total demo IPs
};
```

### 3. **Web3Provider.tsx** - Wallet Connection

Location: `src/components/Web3Provider.tsx`

**Setup:**

```typescript
const config = createConfig({
  chains: [odyssey],
  connectors: [injected()],
  transports: {
    [odyssey.id]: http("https://rpc.odyssey.storyrpc.io"),
  },
});
```

### 4. **StemStack.tsx** - UI Integration

Location: `src/components/StemStack.tsx`

**Minting Flow:**

```typescript
const handleDrop = async () => {
  // 1. Check wallet connection
  if (!isConnected) { alert('Connect wallet'); return; }

  // 2. Get parent IP IDs
  const vocalsIpId = getStemIPAssetId(activeStems.vocals.id);

  // 3. Mint NFT
  const { tokenId } = await mintRemixNFT({...});

  // 4. Register derivative IP
  const result = await mintRemixAsDerivative({
    vocalsIpId, drumsIpId, melodyIpId,
    remixMetadata: {...},
    walletClient,
  });

  // 5. Show success modal
  setDropModalOpen(true);
};
```

## Story Protocol Odyssey Testnet

### Network Details

```
Chain ID: 1516
Network Name: Story Protocol Odyssey Testnet
RPC URL: https://rpc.odyssey.storyrpc.io
Symbol: IP
Block Explorer: https://odyssey.storyscan.xyz
```

### Adding to MetaMask

1. Click "Connect Wallet" in StemFlow
2. MetaMask will prompt to add network
3. Click "Approve" to add Odyssey testnet
4. Switch to Odyssey network

### Get Testnet Tokens

1. Visit: https://faucet.story.foundation
2. Connect your wallet
3. Request IP tokens (for gas)
4. Wait ~30 seconds for confirmation

## Testing Workflow

### Prerequisite Setup

```bash
# 1. Make sure dev server is running
npm run dev

# 2. Open http://localhost:3000 in browser
# 3. Connect MetaMask wallet
# 4. Switch to Odyssey testnet
# 5. Get testnet IP tokens from faucet
```

### Test Case 1: Simple Remix Mint

1. **Select Stems**:

   - Swipe to choose "Midnight Serenade" (vocals)
   - Swipe to choose "Trap Essentials" (drums)
   - Swipe to choose "Synth Wave" (melody)

2. **Adjust Vibe**: Drag slider to 75% (Hype)

3. **Drop Remix**: Click the glowing "Drop" button

4. **Expected Console Output**:

```
🚀 Starting Story Protocol mint...
📝 Parent IP Assets: {
  vocals: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b',
  drums: '0x5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f',
  melody: '0x9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d'
}
🎨 Minting remix NFT...
✅ NFT Minted! Token ID: 123456
🎵 Minting remix as derivative IP...
📝 Remix Metadata: { title: '...', vibeValue: 75 }
✅ Remix registered as derivative!
Transaction Hash: 0x...
```

5. **Verify on Explorer**:
   - Click transaction hash link
   - Opens StoryScan explorer
   - Verify IP Asset shows 3 parent IPs
   - Check royalty split configuration

### Test Case 2: Check Wallet Not Connected

1. Disconnect wallet from MetaMask
2. Try to click "Drop" button
3. **Expected**: Alert "🔒 Please connect your wallet first!"

### Test Case 3: Missing Stems

1. Only select vocals and drums (leave melody empty)
2. Click "Drop" button
3. **Expected**: Alert "🎵 Please select all three stems..."

### Test Case 4: Transaction Rejection

1. Select all stems
2. Click "Drop"
3. In MetaMask popup, click "Reject"
4. **Expected**: Alert with error message about transaction failure

## Royalty Distribution

### On-Chain Enforcement

When the remix generates revenue (streams, downloads, licensing):

```
Total Revenue: 100 IP
├─ Vocalist (45%): 45 IP → 0x1a2b... (vocals parent IP)
├─ Producer (45%): 45 IP → 0x5e6f... (drums parent IP)
└─ Remixer (10%): 10 IP → 0x9c0d... (your wallet)
```

This is enforced by Story Protocol's Royalty Policy smart contracts:

- **Policy Address**: `0x28b4F70ffE5ba7A26aEF979226f77Eb57fb9Fdb6`
- **License Template**: `0x260B6CB6284c89dbE660c0004233f7bB99B5edE7`

## PIL (Programmable IP License) Terms

```typescript
export const PIL_TERMS = {
  transferable: true, // IP can be transferred
  commercialUse: true, // Can be used commercially
  commercialAttribution: true, // Attribution required
  commercialRevShare: 0, // No additional revenue share
  derivativesAllowed: true, // Others can remix this remix
  derivativesAttribution: true, // Attribution required for derivatives
  derivativesApproval: false, // No approval needed for derivatives
  derivativesReciprocal: false, // Not reciprocal license
};
```

## Debugging

### Enable Console Logs

All Story Protocol operations log to browser console:

- `🚀` Workflow start
- `📝` Metadata/config
- `🎨` NFT operations
- `✅` Success states
- `❌` Error states

### Common Issues

**1. "User rejected transaction"**

- User clicked "Reject" in MetaMask
- Solution: Try again and click "Confirm"

**2. "Insufficient IP for gas"**

- Wallet has no IP tokens
- Solution: Visit faucet to get testnet IP

**3. "Wrong network"**

- MetaMask on wrong network
- Solution: Switch to Odyssey testnet (ID: 1516)

**4. "License terms not found"**

- PIL template not deployed on testnet
- Note: Using demo license terms in current build

**5. "Parent IP not registered"**

- Stem doesn't have valid IP Asset ID
- Check: `DEMO_IP_ASSETS` in demo-nft.ts

## Production Considerations

### Before Mainnet Launch

1. **Deploy NFT Contract**:

   - Create proper ERC-721 contract
   - Implement metadata URI standards
   - Add access controls

2. **Register Real Stems**:

   - Call `registerStemAsIP()` for each catalog stem
   - Store IP Asset IDs in database
   - Link to actual audio file CIDs (IPFS)

3. **Configure PIL Terms**:

   - Deploy custom license template if needed
   - Set appropriate royalty percentages
   - Define commercial use restrictions

4. **Update Chain Config**:

   - Change from Odyssey testnet to mainnet
   - Update RPC URLs and contract addresses
   - Test with small amounts first

5. **Add Error Handling**:
   - Retry logic for failed transactions
   - Fallback mechanisms
   - User-friendly error messages

## Resources

- **Story Protocol Docs**: https://docs.story.foundation
- **SDK Reference**: https://github.com/storyprotocol/sdk
- **Odyssey Explorer**: https://odyssey.storyscan.xyz
- **Testnet Faucet**: https://faucet.story.foundation
- **Discord Support**: https://discord.gg/storyprotocol

## Next Steps

1. ✅ Connect wallet to Odyssey testnet
2. ✅ Get testnet IP tokens
3. ✅ Create a remix (select 3 stems)
4. ✅ Drop and mint as IP Asset
5. 🔜 View on StoryScan explorer
6. 🔜 Create multiple remixes
7. 🔜 Test royalty distribution
8. 🔜 Export to TikTok format
