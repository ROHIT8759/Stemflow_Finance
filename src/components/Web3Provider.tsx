'use client';

import { WagmiProvider, createConfig, http } from 'wagmi';
import { injected } from 'wagmi/connectors';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { defineChain } from 'viem';

// Story Protocol Odyssey Testnet
const odyssey = defineChain({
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

// Create Wagmi config with just injected connector (no RainbowKit)
const config = createConfig({
  chains: [odyssey],
  connectors: [injected()],
  transports: {
    [odyssey.id]: http('https://rpc.odyssey.storyrpc.io'),
  },
  ssr: true,
});

const queryClient = new QueryClient();

export function Web3Provider({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  );
}
