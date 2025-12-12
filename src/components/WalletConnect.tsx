'use client';

import { motion } from 'framer-motion';
import { Wallet, Check, LogOut } from 'lucide-react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { injected } from 'wagmi/connectors';
import { useState } from 'react';

export function WalletConnect() {
    const { address, isConnected } = useAccount();
    const { connect } = useConnect();
    const { disconnect } = useDisconnect();
    const [isLoading, setIsLoading] = useState(false);

    if (!isConnected) {
        return (
            <motion.button
                onClick={() => {
                    setIsLoading(true);
                    connect({ connector: injected() });
                }}
                className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 md:px-4 py-2 rounded-lg sm:rounded-xl bg-linear-to-r from-purple-500 to-pink-500 text-white font-semibold text-xs sm:text-sm hover:shadow-lg hover:shadow-purple-500/50 disabled:opacity-50 min-h-[44px]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={isLoading}
            >
                <Wallet size={14} className="sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">{isLoading ? 'Connecting...' : 'Connect Wallet'}</span>
                <span className="sm:hidden">Connect</span>
            </motion.button>
        );
    }

    const displayAddress = address
        ? `${address.slice(0, 4)}...${address.slice(-3)}`
        : 'Connected';

    return (
        <div className="flex gap-1 sm:gap-2">
            <motion.button
                onClick={() => disconnect()}
                className="flex items-center gap-1 px-2 sm:px-3 py-2 rounded-lg sm:rounded-xl bg-red-500/20 text-red-400 font-semibold text-xs sm:text-sm border border-red-500/50 hover:bg-red-500/30 min-h-[44px] min-w-[44px] justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Disconnect Wallet"
            >
                <LogOut size={12} className="sm:w-[14px] sm:h-[14px]" />
            </motion.button>

            <motion.button
                className="hidden sm:flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 md:px-4 py-2 rounded-lg sm:rounded-xl bg-green-500/20 text-green-400 font-semibold text-xs sm:text-sm border border-green-500/50 cursor-default min-h-[44px]"
            >
                <Check size={12} className="sm:w-[14px] sm:h-[14px]" />
                <span className="text-[10px] sm:text-xs">{displayAddress}</span>
            </motion.button>
        </div>
    );
}
