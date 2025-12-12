'use client';

import { motion } from 'framer-motion';
import { DEMO_REMIXES } from '@/data/stems';
import { Heart, Play, Clock, TrendingUp } from 'lucide-react';
import { formatDistanceToNow } from '@/lib/utils';

export function NowPlayingFeed() {
    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <motion.div
                className="flex items-center justify-between px-3 sm:px-4 md:px-6 py-2 sm:py-3 border-b border-white/10 safe-area-top"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="flex items-center gap-1.5 sm:gap-2">
                    <TrendingUp size={16} className="sm:w-5 sm:h-5 text-purple-400" />
                    <h2 className="text-base sm:text-lg font-bold text-white">Trending Remixes</h2>
                </div>
                <span className="text-[10px] sm:text-xs text-white/50 hidden sm:inline">Updated just now</span>
            </motion.div>

            {/* Feed */}
            <div className="flex-1 overflow-y-auto py-1 sm:py-2 pb-24 sm:pb-32">
                {DEMO_REMIXES.map((remix, index) => (
                    <motion.div
                        key={remix.id}
                        className="px-3 sm:px-4 py-2 sm:py-3 hover:bg-white/5 transition-colors cursor-pointer"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className="flex gap-2 sm:gap-3">
                            {/* Album art / visual */}
                            <motion.div
                                className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-lg sm:rounded-xl overflow-hidden bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex items-center justify-center flex-shrink-0"
                                whileHover={{ scale: 1.05 }}
                            >
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 bg-black/40 transition-opacity">
                                    <Play size={20} className="sm:w-6 sm:h-6 text-white" />
                                </div>
                                <span className="text-xl sm:text-2xl">
                                    {remix.vibeSettings.value < 50 ? '🌙' : '⚡'}
                                </span>
                            </motion.div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-white truncate text-sm sm:text-base">
                                    {remix.mashup.vocals?.title} × {remix.mashup.drums?.title}
                                </h3>
                                <p className="text-xs sm:text-sm text-white/60 truncate">
                                    by {remix.creator.username}
                                </p>
                                <div className="flex items-center gap-2 sm:gap-3 mt-0.5 sm:mt-1 text-[10px] sm:text-xs text-white/40">
                                    <span className="flex items-center gap-0.5 sm:gap-1">
                                        <Play size={8} className="sm:w-[10px] sm:h-[10px]" />
                                        {remix.mashup.plays.toLocaleString()}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Heart size={10} />
                                        {remix.mashup.likes.toLocaleString()}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Clock size={10} />
                                        {formatDistanceToNow(remix.timestamp)}
                                    </span>
                                </div>
                            </div>

                            {/* Vibe indicator */}
                            <div className="flex flex-col items-center justify-center">
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                                    style={{
                                        backgroundColor: remix.vibeSettings.value < 50
                                            ? 'rgba(78, 205, 196, 0.2)'
                                            : 'rgba(255, 107, 107, 0.2)',
                                    }}
                                >
                                    {remix.vibeSettings.value < 50 ? '🌙' : '🔥'}
                                </div>
                            </div>
                        </div>

                        {/* Stems used */}
                        <div className="flex gap-2 mt-2 ml-19">
                            {remix.mashup.vocals && (
                                <span className="px-2 py-0.5 bg-pink-500/20 rounded-full text-xs text-pink-400">
                                    🎤 {remix.mashup.vocals.artist.name}
                                </span>
                            )}
                            {remix.mashup.drums && (
                                <span className="px-2 py-0.5 bg-amber-500/20 rounded-full text-xs text-amber-400">
                                    🥁 {remix.mashup.drums.artist.name}
                                </span>
                            )}
                            {remix.mashup.melody && (
                                <span className="px-2 py-0.5 bg-violet-500/20 rounded-full text-xs text-violet-400">
                                    🎹 {remix.mashup.melody.artist.name}
                                </span>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Load more */}
            <motion.div
                className="p-4 border-t border-white/10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                <button className="w-full py-3 rounded-xl bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-colors text-sm font-medium">
                    Load More Remixes
                </button>
            </motion.div>
        </div>
    );
}
