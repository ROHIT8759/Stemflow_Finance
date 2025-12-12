'use client';

import { motion } from 'framer-motion';
import { Wallet, Settings, Edit3, Award, Music, Heart, Users } from 'lucide-react';

export function ProfileView() {
    // Demo user data
    const user = {
        username: 'BeatCreator',
        address: '0x1234...5678',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=BeatCreator',
        stats: {
            remixes: 12,
            likes: 234,
            followers: 89,
        },
        earnings: {
            total: 0.45,
            pending: 0.12,
        },
    };

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between px-3 sm:px-4 md:px-6 py-2 sm:py-3 border-b border-white/10 safe-area-top flex-shrink-0">
                <h2 className="text-base sm:text-lg font-bold text-white">Profile</h2>
                <motion.button
                    className="p-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                >
                    <Settings size={18} className="sm:w-5 sm:h-5" />
                </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto pb-24 sm:pb-32">
                {/* Profile Card */}
                <motion.div
                    className="mx-3 sm:mx-4 md:mx-6 mt-3 sm:mt-4 p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-white/10 backdrop-blur-sm"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="flex items-center gap-3 sm:gap-4">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={user.avatar}
                            alt={user.username}
                            className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-white/10"
                        />
                        <div className="flex-1">
                            <div className="flex items-center gap-1.5 sm:gap-2">
                                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white truncate">{user.username}</h3>
                                <motion.button
                                    className="p-1 rounded-full hover:bg-white/10 text-white/50 min-h-[32px] min-w-[32px] flex items-center justify-center"
                                    whileHover={{ scale: 1.1 }}
                                >
                                    <Edit3 size={12} className="sm:w-[14px] sm:h-[14px]" />
                                </motion.button>
                            </div>
                            <p className="text-xs sm:text-sm text-white/50 mt-0.5 sm:mt-1 truncate">{user.address}</p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 mt-4 sm:mt-5 md:mt-6">
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-1 text-white/60">
                                <Music size={12} className="sm:w-[14px] sm:h-[14px]" />
                            </div>
                            <p className="text-xl sm:text-2xl font-bold text-white mt-0.5 sm:mt-1">{user.stats.remixes}</p>
                            <p className="text-[10px] sm:text-xs text-white/50">Remixes</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-1 text-white/60">
                                <Heart size={12} className="sm:w-[14px] sm:h-[14px]" />
                            </div>
                            <p className="text-xl sm:text-2xl font-bold text-white mt-0.5 sm:mt-1">{user.stats.likes}</p>
                            <p className="text-[10px] sm:text-xs text-white/50">Likes</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-1 text-white/60">
                                <Users size={12} className="sm:w-[14px] sm:h-[14px]" />
                            </div>
                            <p className="text-xl sm:text-2xl font-bold text-white mt-0.5 sm:mt-1">{user.stats.followers}</p>
                            <p className="text-[10px] sm:text-xs text-white/50">Followers</p>
                        </div>
                    </div>
                </motion.div>

                {/* Earnings Card */}
                <motion.div
                    className="mx-3 sm:mx-4 md:mx-6 mt-3 sm:mt-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                            <Award size={16} className="sm:w-5 sm:h-5 text-amber-400" />
                            <span className="font-semibold text-white text-sm sm:text-base">Royalty Earnings</span>
                        </div>
                        <motion.button
                            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full bg-purple-500/20 text-purple-400 text-xs sm:text-sm font-medium min-h-[36px]"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Wallet size={12} className="sm:w-[14px] sm:h-[14px]" />
                            <span className="hidden sm:inline">Claim</span>
                            <span className="sm:hidden">Claim</span>
                        </motion.button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-white/50">Total Earned</p>
                            <p className="text-xl font-bold text-white">{user.earnings.total} ETH</p>
                        </div>
                        <div>
                            <p className="text-sm text-white/50">Pending</p>
                            <p className="text-xl font-bold text-amber-400">{user.earnings.pending} ETH</p>
                        </div>
                    </div>
                </motion.div>

                {/* My Remixes */}
                <motion.div
                    className="mx-4 mt-4 flex-1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h3 className="font-semibold text-white mb-3">My Remixes</h3>
                    <div className="space-y-2">
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                                whileHover={{ x: 4 }}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex items-center justify-center">
                                        🎵
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-white">Remix #{i}</p>
                                        <p className="text-xs text-white/50">Created {i} day{i > 1 ? 's' : ''} ago</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-purple-400">0.0{i} ETH</p>
                                        <p className="text-xs text-white/50">{i * 12} plays</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
