'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Check, Copy, QrCode } from 'lucide-react';
import { useState } from 'react';
import { Mashup } from '@/types';
import { ROYALTY_SPLIT } from '@/lib/story-protocol';

interface DropModalProps {
  isOpen: boolean;
  onClose: () => void;
  mashup: Mashup | null;
  ipAssetId: string | null;
  txHash: string | null;
}

export function DropModal({ isOpen, onClose, mashup, ipAssetId, txHash }: DropModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shortenHash = (hash: string) =>
    `${hash.slice(0, 6)}...${hash.slice(-4)}`;

  if (!mashup) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-x-4 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-gradient-to-b from-gray-900 to-black"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1 rounded-full bg-white/20" />
            </div>

            {/* Close button */}
            <button
              onClick={onClose}
              title="Close modal"
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white/60 hover:bg-white/20"
            >
              <X size={20} />
            </button>

            {/* Content */}
            <div className="px-6 pb-8">
              {/* Success Header */}
              <div className="text-center mb-6">
                <motion.div
                  className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                >
                  <Check size={40} className="text-white" />
                </motion.div>
                <h2 className="text-2xl font-bold text-white mb-2">Remix Dropped! 🎉</h2>
                <p className="text-white/60">Your mashup is now registered on Story Protocol</p>
              </div>

              {/* Mashup Info */}
              <div className="bg-white/5 rounded-2xl p-4 mb-4">
                <h3 className="text-sm font-medium text-white/60 mb-3">Your Mashup</h3>
                <div className="space-y-2">
                  {mashup.vocals && (
                    <div className="flex items-center gap-2 text-sm">
                      <span>🎤</span>
                      <span className="text-white">{mashup.vocals.title}</span>
                      <span className="text-white/40">by {mashup.vocals.artist.name}</span>
                    </div>
                  )}
                  {mashup.drums && (
                    <div className="flex items-center gap-2 text-sm">
                      <span>🥁</span>
                      <span className="text-white">{mashup.drums.title}</span>
                      <span className="text-white/40">by {mashup.drums.artist.name}</span>
                    </div>
                  )}
                  {mashup.melody && (
                    <div className="flex items-center gap-2 text-sm">
                      <span>🎹</span>
                      <span className="text-white">{mashup.melody.title}</span>
                      <span className="text-white/40">by {mashup.melody.artist.name}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Royalty Split */}
              <div className="bg-white/5 rounded-2xl p-4 mb-4">
                <h3 className="text-sm font-medium text-white/60 mb-3">Royalty Split</h3>
                <div className="flex justify-between">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-pink-400">{ROYALTY_SPLIT.vocalist}%</p>
                    <p className="text-xs text-white/40">Vocalist</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-amber-400">{ROYALTY_SPLIT.producer}%</p>
                    <p className="text-xs text-white/40">Producer</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-400">{ROYALTY_SPLIT.remixer}%</p>
                    <p className="text-xs text-white/40">You</p>
                  </div>
                </div>
              </div>

              {/* Transaction Info */}
              {ipAssetId && txHash && (
                <div className="bg-white/5 rounded-2xl p-4 mb-6">
                  <h3 className="text-sm font-medium text-white/60 mb-3">On-Chain Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white/40">IP Asset ID</span>
                      <button
                        onClick={() => handleCopy(ipAssetId)}
                        className="flex items-center gap-2 text-sm text-white hover:text-purple-400"
                      >
                        {shortenHash(ipAssetId)}
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white/40">Transaction</span>
                      <a
                        href={`https://testnet.storyscan.xyz/tx/${txHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300"
                      >
                        {shortenHash(txHash)}
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-3">
                <motion.button
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <QrCode size={20} />
                  Export for TikTok
                </motion.button>
                <motion.button
                  className="w-full py-4 rounded-2xl bg-white/10 text-white font-semibold"
                  whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.15)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                >
                  Create Another Remix
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
