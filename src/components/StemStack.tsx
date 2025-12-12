'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { StemCard } from './StemCard';
import { VibeSlider } from './VibeSlider';
import { DropButton } from './DropButton';
import { DropModal } from './DropModal';
import { PlayControls } from './PlayControls';
import { WalletConnect } from './WalletConnect';
import { useAudioStore } from '@/store/audioStore';
import { ALL_STEMS } from '@/data/stems';
import { StemType, Mashup } from '@/types';
import { Shuffle, RotateCcw } from 'lucide-react';
import { useAccount, useWalletClient } from 'wagmi';
import { mintRemixAsDerivative } from '@/lib/story-protocol';
import { getStemIPAssetId, mintRemixNFT } from '@/lib/demo-nft';
import { Address } from 'viem';
import { getAudioEngine } from '@/lib/audioEngine';

export function StemStack() {
    const {
        activeStems,
        setActiveStem,
        vibeSettings,
        setVibeValue,
        isPlaying,
        setIsPlaying
    } = useAudioStore();

    const [stemIndices, setStemIndices] = useState({
        vocals: 0,
        drums: 0,
        melody: 0,
    });

    const handleSwipe = async (type: StemType, direction: 'left' | 'right') => {
        const stems = ALL_STEMS[type];
        const currentIndex = stemIndices[type];

        let newIndex: number;
        if (direction === 'right') {
            newIndex = (currentIndex + 1) % stems.length;
        } else {
            newIndex = (currentIndex - 1 + stems.length) % stems.length;
        }

        setStemIndices(prev => ({ ...prev, [type]: newIndex }));
        const newStem = stems[newIndex];
        setActiveStem(type, newStem);

        // Preload audio in background
        const audioEngine = getAudioEngine();
        try {
            await audioEngine.loadStem(newStem);
        } catch (error) {
            console.error('Failed to preload stem:', error);
        }
    };

    const handleShuffle = () => {
        const types: StemType[] = ['vocals', 'drums', 'melody'];
        const newIndices = { ...stemIndices };

        types.forEach(type => {
            const randomIndex = Math.floor(Math.random() * ALL_STEMS[type].length);
            newIndices[type] = randomIndex;
            setActiveStem(type, ALL_STEMS[type][randomIndex]);
        });

        setStemIndices(newIndices);
    };

    const handleReset = () => {
        const audioEngine = getAudioEngine();
        audioEngine.stop();
        audioEngine.unloadAll();
        setIsPlaying(false);
        setStemIndices({ vocals: 0, drums: 0, melody: 0 });
        setActiveStem('vocals', null);
        setActiveStem('drums', null);
        setActiveStem('melody', null);
        setVibeValue(50);
    };

    const { isConnected } = useAccount();
    const { data: walletClient } = useWalletClient();
    const [dropModalOpen, setDropModalOpen] = useState(false);
    const [droppedMashup, setDroppedMashup] = useState<Mashup | null>(null);
    const [txHash, setTxHash] = useState<Address | null>(null);

    const handleDrop = async () => {
        if (!walletClient || !isConnected) {
            console.error('Wallet not connected');
            alert('🔒 Please connect your wallet first!\n\nYou need a Web3 wallet (like MetaMask) connected to Story Protocol Odyssey testnet to mint remixes.');
            return;
        }

        if (!allStemsSelected) {
            alert('🎵 Please select all three stems (vocals, drums, melody) before dropping!');
            return;
        }

        try {
            console.log('🚀 Starting Story Protocol mint...');

            // Step 1: Get IP Asset IDs for each stem
            const vocalsIpId = getStemIPAssetId(activeStems.vocals!.id);
            const drumsIpId = getStemIPAssetId(activeStems.drums!.id);
            const melodyIpId = getStemIPAssetId(activeStems.melody!.id);

            console.log('📝 Parent IP Assets:', {
                vocals: vocalsIpId,
                drums: drumsIpId,
                melody: melodyIpId,
            });

            // Step 2: Mint the remix NFT (this would be your actual NFT contract)
            const { tokenId, tokenContract } = await mintRemixNFT({
                title: `${activeStems.vocals!.title} × ${activeStems.drums!.title} Remix`,
                artists: [
                    activeStems.vocals!.artist.name,
                    activeStems.drums!.artist.name,
                    activeStems.melody!.artist.name,
                ],
                vibeValue: vibeSettings.value,
            });

            // Step 3: Register as derivative IP on Story Protocol
            console.log('📦 NFT Token:', { tokenId: tokenId.toString(), tokenContract });
            const result = await mintRemixAsDerivative({
                vocalsIpId,
                drumsIpId,
                melodyIpId,
                remixMetadata: {
                    title: `${activeStems.vocals!.title} × ${activeStems.drums!.title} Remix`,
                    description: `A StemFlow remix combining ${activeStems.vocals!.artist.name}, ${activeStems.drums!.artist.name}, and ${activeStems.melody!.artist.name}. Vibe: ${vibeSettings.value}% 🔥`,
                    artists: [
                        activeStems.vocals!.artist.name,
                        activeStems.drums!.artist.name,
                        activeStems.melody!.artist.name,
                    ],
                    vibeValue: vibeSettings.value,
                },
                walletClient,
            });

            console.log('✅ Remix minted successfully!', result);

            // Step 4: Update UI with results
            setDroppedMashup({
                id: result.ipId,
                vocals: activeStems.vocals,
                drums: activeStems.drums,
                melody: activeStems.melody,
                createdAt: new Date(),
                ipAssetId: result.ipId,
                parentIpIds: [vocalsIpId, drumsIpId, melodyIpId],
                royaltySplit: { vocalistShare: 45, producerShare: 45, remixerShare: 10 },
                likes: 0,
                plays: 0,
            });
            setTxHash(result.txHash);
            setDropModalOpen(true);
        } catch (error) {
            console.error('❌ Drop failed:', error);
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            alert(`⚠️ Failed to mint remix\n\n${errorMessage}\n\nMake sure you:\n✓ Are connected to Story Protocol Odyssey testnet\n✓ Have enough IP tokens for gas\n✓ Have approved the transaction in your wallet`);
        }
    };
    const allStemsSelected = Object.values(activeStems).every(stem => stem !== null);

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <motion.div
                className="flex items-center justify-between px-3 sm:px-4 md:px-6 py-2 sm:py-3 safe-area-top"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="text-lg sm:text-xl md:text-2xl font-bold bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    StemFlow
                </h1>
                <div className="flex gap-1 sm:gap-1 sm:gap-2">
                    <WalletConnect />
                    <motion.button
                        className="p-2 sm:p-2.5 md:p-3 rounded-full bg-white/10 text-white/70 hover:bg-white/20 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleShuffle}
                        title="Shuffle Stems"
                    >
                        <Shuffle size={16} className="sm:w-[18px] sm:h-[18px]" />
                    </motion.button>
                    <motion.button
                        className="p-2 sm:p-2.5 md:p-3 rounded-full bg-white/10 text-white/70 hover:bg-white/20 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <RotateCcw size={16} className="sm:w-[18px] sm:h-[18px]" />
                    </motion.button>
                </div>
            </motion.div>

            {/* Stem Cards Stack */}
            <div className="flex-1 flex flex-col gap-3 px-4 py-2 overflow-hidden">
                <AnimatePresence mode="popLayout">
                    {(['vocals', 'drums', 'melody'] as StemType[]).map((type, index) => (
                        <motion.div
                            key={type}
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <StemCard
                                stem={activeStems[type]}
                                type={type}
                                isActive={isPlaying}
                                onSwipeLeft={() => handleSwipe(type, 'left')}
                                onSwipeRight={() => handleSwipe(type, 'right')}
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Play Controls */}
            <div className="py-4">
                <PlayControls />
            </div>

            {/* Vibe Slider */}
            <motion.div
                className="py-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <VibeSlider value={vibeSettings.value} onChange={setVibeValue} />
            </motion.div>

            {/* Drop Button */}
            <motion.div
                className="flex justify-center py-6 pb-24 sm:pb-32"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
            >
                <DropButton
                    disabled={!allStemsSelected}
                    onDrop={handleDrop}
                />
            </motion.div>

            {/* License info hint */}
            <AnimatePresence>
                {allStemsSelected && (
                    <motion.p
                        className="text-center text-xs text-white/40 pb-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        Dropping will mint your remix on Story Protocol
                        <br />
                        <span className="text-purple-400">45% Vocalist • 45% Producer • 10% You</span>
                    </motion.p>
                )}
            </AnimatePresence>

            {/* Drop Modal */}
            <DropModal
                isOpen={dropModalOpen}
                onClose={() => setDropModalOpen(false)}
                mashup={droppedMashup}
                ipAssetId={droppedMashup?.ipAssetId || null}
                txHash={txHash}
            />
        </div>
    );
}
