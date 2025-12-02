"use client";

import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "./ui/glass-card";
import { 
  Sparkles, 
  GitMerge, 
  Coins, 
  TrendingUp, 
  User, 
  Zap,
  Heart,
  MessageCircle,
  Share2
} from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

interface FeedItem {
  id: string;
  type: "submission" | "merge" | "payout" | "trending" | "vote";
  user: {
    name: string;
    avatar: string;
    reputation: number;
  };
  project: string;
  content: string;
  timestamp: Date;
  stats: {
    likes: number;
    comments: number;
    shares: number;
  };
}

const feedIcons = {
  submission: { icon: Sparkles, color: "text-purple-400", bg: "bg-purple-500/20" },
  merge: { icon: GitMerge, color: "text-cyan-400", bg: "bg-cyan-500/20" },
  payout: { icon: Coins, color: "text-yellow-400", bg: "bg-yellow-500/20" },
  trending: { icon: TrendingUp, color: "text-green-400", bg: "bg-green-500/20" },
  vote: { icon: Heart, color: "text-pink-400", bg: "bg-pink-500/20" },
};

const mockFeed: FeedItem[] = [
  {
    id: "1",
    type: "submission",
    user: { name: "CryptoArtist", avatar: "/avatars/1.png", reputation: 850 },
    project: "DeFi Dashboard",
    content: "New UI component submitted: Animated token swap widget with real-time price updates",
    timestamp: new Date(Date.now() - 120000),
    stats: { likes: 24, comments: 8, shares: 3 },
  },
  {
    id: "2",
    type: "merge",
    user: { name: "AIForge", avatar: "/avatars/ai.png", reputation: 9999 },
    project: "NFT Marketplace",
    content: "AI merged 3 tiles into enhanced gallery view (+15 quality score)",
    timestamp: new Date(Date.now() - 300000),
    stats: { likes: 56, comments: 12, shares: 8 },
  },
  {
    id: "3",
    type: "payout",
    user: { name: "BuilderDAO", avatar: "/avatars/2.png", reputation: 1200 },
    project: "GameFi Platform",
    content: "Received 500 VIBE tokens for smart contract contribution",
    timestamp: new Date(Date.now() - 600000),
    stats: { likes: 89, comments: 23, shares: 15 },
  },
  {
    id: "4",
    type: "trending",
    user: { name: "System", avatar: "/avatars/system.png", reputation: 0 },
    project: "Metaverse Hub",
    content: "Project reached 1000 contributions! Now trending #1",
    timestamp: new Date(Date.now() - 900000),
    stats: { likes: 234, comments: 67, shares: 45 },
  },
  {
    id: "5",
    type: "vote",
    user: { name: "Community", avatar: "/avatars/3.png", reputation: 0 },
    project: "DAO Toolkit",
    content: "Voting ended: Dark theme variant selected as primary (78% votes)",
    timestamp: new Date(Date.now() - 1200000),
    stats: { likes: 156, comments: 34, shares: 21 },
  },
];

function FeedCard({ item, index }: { item: FeedItem; index: number }) {
  const { icon: Icon, color, bg } = feedIcons[item.type];
  const [liked, setLiked] = useState(false);

  const timeAgo = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -50, scale: 0.95 }}
      transition={{ 
        delay: index * 0.1,
        type: "spring",
        stiffness: 300,
        damping: 25
      }}
    >
      <GlassCard className="p-5 mb-4" glowColor={item.type === "payout" ? "yellow" : "purple"}>
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 p-[2px]">
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                  <User className="w-6 h-6 text-gray-400" />
                </div>
              </div>
              <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full ${bg} flex items-center justify-center`}>
                <Icon className={`w-3 h-3 ${color}`} />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">{item.user.name}</span>
                {item.user.reputation > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-400 text-xs">
                    ⚡ {item.user.reputation}
                  </span>
                )}
              </div>
              <span className="text-sm text-gray-400">{timeAgo(item.timestamp)}</span>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${bg} ${color}`}>
            {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
          </span>
        </div>

        {/* Project tag */}
        <div className="mb-3">
          <span className="text-sm text-gray-400">in </span>
          <span className="text-cyan-400 font-medium">{item.project}</span>
        </div>

        {/* Content */}
        <p className="text-gray-200 mb-4 leading-relaxed">{item.content}</p>

        {/* Preview card for merges/submissions */}
        {(item.type === "submission" || item.type === "merge") && (
          <motion.div 
            className="relative h-40 rounded-xl bg-gradient-to-br from-purple-900/50 to-cyan-900/50 mb-4 overflow-hidden"
            whileHover={{ scale: 1.02 }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Zap className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <span className="text-sm text-gray-400">Preview Available</span>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </motion.div>
        )}

        {/* Payout animation */}
        {item.type === "payout" && (
          <motion.div 
            className="relative h-24 rounded-xl bg-gradient-to-br from-yellow-900/30 to-orange-900/30 mb-4 overflow-hidden flex items-center justify-center"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center gap-3"
            >
              <Coins className="w-10 h-10 text-yellow-400" />
              <span className="text-3xl font-bold text-yellow-400">+500 VIBE</span>
            </motion.div>
            {/* Confetti effect */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  background: ["#FFD700", "#FFA500", "#FF6347", "#9370DB", "#00CED1"][i % 5],
                  left: `${Math.random() * 100}%`,
                }}
                initial={{ y: -20, opacity: 1 }}
                animate={{ y: 100, opacity: 0 }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </motion.div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setLiked(!liked)}
            className={`flex items-center gap-2 transition-colors ${
              liked ? "text-pink-400" : "text-gray-400 hover:text-pink-400"
            }`}
          >
            <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
            <span className="text-sm">{item.stats.likes + (liked ? 1 : 0)}</span>
          </motion.button>
          <button className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors">
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm">{item.stats.comments}</span>
          </button>
          <button className="flex items-center gap-2 text-gray-400 hover:text-green-400 transition-colors">
            <Share2 className="w-5 h-5" />
            <span className="text-sm">{item.stats.shares}</span>
          </button>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function LiveFeed() {
  const [feed, setFeed] = useState(mockFeed);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      const newItem: FeedItem = {
        id: Date.now().toString(),
        type: ["submission", "merge", "payout", "trending", "vote"][Math.floor(Math.random() * 5)] as FeedItem["type"],
        user: { 
          name: `Builder${Math.floor(Math.random() * 1000)}`, 
          avatar: "/avatars/default.png", 
          reputation: Math.floor(Math.random() * 2000) 
        },
        project: ["DeFi Hub", "NFT Studio", "GameFi Arena", "DAO Tools"][Math.floor(Math.random() * 4)],
        content: "New activity in the ecosystem...",
        timestamp: new Date(),
        stats: { 
          likes: Math.floor(Math.random() * 100), 
          comments: Math.floor(Math.random() * 30), 
          shares: Math.floor(Math.random() * 20) 
        },
      };
      setFeed((prev) => [newItem, ...prev.slice(0, 9)]);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <Zap className="w-6 h-6 text-yellow-400" />
          </motion.div>
          Live Feed
        </h2>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm text-gray-400">Real-time</span>
        </div>
      </div>

      {/* Feed items */}
      <AnimatePresence mode="popLayout">
        {feed.map((item, index) => (
          <FeedCard key={item.id} item={item} index={index} />
        ))}
      </AnimatePresence>
    </div>
  );
}
