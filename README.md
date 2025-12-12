# 🎵 StemFlow - The "Tinder" for Music Production

**Create viral mashups by swiping. Remix music legally with Story Protocol licensing.**

StemFlow is a mobile-first, gesture-based interface where users create viral mashups by simply swiping. It turns passive listeners into active creators, using Sigma Music's real-world catalog of indie artists.

## 🌟 Features

### The "Stack" Interface

- **Three Vertical Slots**: Vocals 🎤, Drums 🥁, Melody 🎹
- **Swipe Navigation**: Swipe left/right on each slot to cycle through different stems
- **Real-time Waveform Animation**: Visual feedback with animated waveforms using Framer Motion
- **Auto Beat-Matching**: Automatically syncs stems to the same tempo

### The "Vibe" Slider

- **Circular Gradient Slider**: Drag to change the vibe from "Chill" 🌙 to "Hype" ⚡
- **AI-Powered Adjustments**: Real-time tempo, pitch, and filter modifications
- **Visual Feedback**: Dynamic emoji and color changes based on vibe level

### The "Drop" Button

- **One-Tap Minting**: Register your mashup as an IP Asset on Story Protocol
- **Automatic Licensing**: Smart contracts handle royalty splits automatically
- **TikTok Export**: Generate videos with license QR code watermarks

## 🔗 Story Protocol Integration

StemFlow uses **Story Protocol** to register remixes as derivative IP assets with automatic royalty distribution.

### How It Works

When you hit "Drop":

1. **🎨 NFT Minting**: Your remix is minted as an ERC-721 token
2. **📝 IP Registration**: The NFT is registered as a derivative IP Asset on Story Protocol
3. **🔗 Parent Linking**: Three parent IPs are linked (vocals, drums, melody)
4. **💰 Royalty Enforcement**: Smart contracts automatically split revenues:
   - **45%** to Vocalist (Parent IP A)
   - **45%** to Producer (Parent IP B)
   - **10%** to Remixer (You)
5. **🌐 On-Chain License**: Programmable IP License (PIL) terms attached
6. **✅ Transaction Confirmed**: View on [StoryScan Explorer](https://odyssey.storyscan.xyz)

### Story Protocol Configuration

- **Network**: Story Protocol Odyssey Testnet
- **Chain ID**: `1516`
- **RPC URL**: `https://rpc.odyssey.storyrpc.io`
- **Block Explorer**: https://odyssey.storyscan.xyz
- **Faucet**: https://faucet.story.foundation (get testnet IP tokens)

### Testing Story Protocol

1. **Connect Wallet**: Click "Connect Wallet" in the app header
2. **Switch Network**: MetaMask will prompt you to add Odyssey testnet
3. **Get Testnet IP**: Visit the faucet to get IP tokens for gas
4. **Create Remix**: Select vocals, drums, and melody stems
5. **Drop It**: Click the glowing "Drop" button
6. **Approve Transaction**: Sign the transaction in your wallet
7. **View on Explorer**: Click the transaction hash to see your IP asset!

### Demo IP Assets

All stems in the catalog are pre-registered as IP Assets:

```typescript
// Example stem with IP Asset ID
{
  id: 'vocals-1',
  title: 'Midnight Serenade',
  artist: 'Luna Wave',
  ipAssetId: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b',
  // ... other properties
}
```

### Story Protocol SDK Usage

```typescript
import { mintRemixAsDerivative } from "@/lib/story-protocol";

// Register remix as derivative IP
const result = await mintRemixAsDerivative({
  vocalsIpId: "0x...",
  drumsIpId: "0x...",
  melodyIpId: "0x...",
  remixMetadata: {
    title: "My Remix",
    description: "A creative mashup",
    artists: ["Artist A", "Artist B", "Artist C"],
    vibeValue: 75,
  },
  walletClient,
});

console.log("IP Asset:", result.ipId);
console.log("Transaction:", result.txHash);
```

## 🛠 Tech Stack

- **Framework**: Next.js 16 (PWA optimized for mobile)
- **Audio Engine**: Tone.js (browser audio synthesis and effects)
- **Animations**: Framer Motion (fluid, gesture-based UI)
- **State Management**: Zustand
- **Styling**: Tailwind CSS 4
- **Blockchain**: Story Protocol SDK (IP licensing)
- **Icons**: Lucide React

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles + animations
│   ├── layout.tsx       # App layout with PWA meta
│   └── page.tsx         # Main app entry
├── components/
│   ├── StemStack.tsx    # Main mixer interface
│   ├── StemCard.tsx     # Swipeable stem cards
│   ├── VibeSlider.tsx   # Vibe control slider
│   ├── DropButton.tsx   # Mint button with animations
│   ├── DropModal.tsx    # Success modal with details
│   ├── Waveform.tsx     # Audio waveform visualizer
│   ├── PlayControls.tsx # Play/pause/volume
│   ├── BottomNav.tsx    # Navigation tabs
│   ├── NowPlayingFeed.tsx # Trending remixes feed
│   ├── ProfileView.tsx  # User profile & earnings
│   └── Onboarding.tsx   # First-run tutorial
├── hooks/
│   └── useAudioEngine.ts # Tone.js audio management
├── store/
│   ├── audioStore.ts    # Audio state (Zustand)
│   └── uiStore.ts       # UI state (Zustand)
├── lib/
│   ├── story-protocol.ts # Story Protocol integration
│   └── utils.ts         # Utility functions
├── data/
│   └── stems.ts         # Demo stems & artists
└── types/
    └── index.ts         # TypeScript definitions
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in a mobile browser or device emulator for the best experience.

## 📱 PWA Support

StemFlow is a Progressive Web App. Install it on your phone for the native app experience:

1. Open the app in Chrome/Safari
2. Tap "Add to Home Screen"
3. Launch from your home screen

## 🎯 Roadmap

- [x] **Week 1**: Build the "Swipe" UI with dummy audio
- [x] **Week 2**: Integrate Sigma Music assets
- [ ] **Week 3**: Connect to Story Protocol testnet
- [ ] **Week 4**: Polish visualizer + social feed

## 🏆 Buildathon Tracks

- **Creative Front-End / UX Track**: Beautiful, gesture-based interface
- **Partner Bounty**: Sigma Music integration
- **Core Theme**: Remixing/IP with Story Protocol

## 📄 License

MIT
