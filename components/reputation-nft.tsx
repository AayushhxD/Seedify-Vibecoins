"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { 
  Sparkles, 
  Code, 
  Palette, 
  FileText, 
  Cpu, 
  Zap,
  Trophy,
  Star
} from "lucide-react";

interface ReputationNFTProps {
  user: {
    name: string;
    address: string;
    avatar?: string;
  };
  stats: {
    contributions: number;
    aiScore: number;
    votesEarned: number;
    payouts: number;
    level: number;
  };
  skills: {
    ui: number;
    backend: number;
    design: number;
    content: number;
    smartContract: number;
  };
  className?: string;
}

const skillIcons = {
  ui: Palette,
  backend: Code,
  design: Sparkles,
  content: FileText,
  smartContract: Cpu,
};

const skillColors = {
  ui: "from-purple-500 to-pink-500",
  backend: "from-green-500 to-emerald-500",
  design: "from-yellow-500 to-orange-500",
  content: "from-blue-500 to-cyan-500",
  smartContract: "from-red-500 to-rose-500",
};

const levelColors = [
  "from-gray-500 to-gray-600",      // Level 0-1
  "from-green-500 to-emerald-500",  // Level 2-3
  "from-blue-500 to-cyan-500",      // Level 4-5
  "from-purple-500 to-violet-500",  // Level 6-7
  "from-yellow-500 to-orange-500",  // Level 8-9
  "from-pink-500 to-rose-500",      // Level 10+
];

const getLevelColor = (level: number) => {
  if (level >= 10) return levelColors[5];
  return levelColors[Math.floor(level / 2)];
};

const getLevelTitle = (level: number) => {
  if (level < 2) return "Novice Builder";
  if (level < 4) return "Apprentice";
  if (level < 6) return "Craftsman";
  if (level < 8) return "Expert";
  if (level < 10) return "Master";
  return "Legendary";
};

export function ReputationNFT({ user, stats, skills, className }: ReputationNFTProps) {
  const maxSkill = Math.max(...Object.values(skills));
  
  return (
    <motion.div
      initial={{ rotateY: -10, rotateX: 5 }}
      animate={{ rotateY: 0, rotateX: 0 }}
      whileHover={{ 
        rotateY: 5, 
        rotateX: -5,
        scale: 1.02,
        transition: { type: "spring", stiffness: 300 }
      }}
      className={cn(
        "relative w-80 rounded-3xl overflow-hidden",
        "transform-gpu perspective-1000",
        className
      )}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Animated border */}
      <motion.div
        className="absolute -inset-[2px] rounded-3xl opacity-75"
        style={{
          background: `linear-gradient(45deg, #8B5CF6, #06B6D4, #EC4899, #8B5CF6)`,
          backgroundSize: "300% 300%",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      />

      {/* Card content */}
      <div className="relative bg-black/90 backdrop-blur-xl rounded-3xl p-6">
        {/* Header with level indicator */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center",
                "bg-gradient-to-br",
                getLevelColor(stats.level)
              )}
            >
              <Trophy className="w-5 h-5 text-white" />
            </motion.div>
            <div>
              <span className="text-xs text-gray-400">Level {stats.level}</span>
              <p className="text-sm font-semibold text-white">{getLevelTitle(stats.level)}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {[...Array(Math.min(5, Math.floor(stats.level / 2)))].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Avatar and name */}
        <div className="text-center mb-6">
          <motion.div 
            className={cn(
              "w-20 h-20 mx-auto rounded-full p-[3px] mb-3",
              "bg-gradient-to-br",
              getLevelColor(stats.level)
            )}
            animate={{ 
              boxShadow: [
                "0 0 20px rgba(139, 92, 246, 0.3)",
                "0 0 40px rgba(139, 92, 246, 0.5)",
                "0 0 20px rgba(139, 92, 246, 0.3)",
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-600 to-cyan-600 flex items-center justify-center text-2xl font-bold text-white">
              {user.name.charAt(0)}
            </div>
          </motion.div>
          <h3 className="text-xl font-bold text-white mb-1">{user.name}</h3>
          <p className="text-sm text-gray-400 font-mono">
            {user.address.slice(0, 6)}...{user.address.slice(-4)}
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {[
            { label: "Contributions", value: stats.contributions, icon: "🔨" },
            { label: "AI Score", value: stats.aiScore, icon: "🤖" },
            { label: "Votes", value: stats.votesEarned, icon: "❤️" },
            { label: "Payouts", value: `$${stats.payouts}`, icon: "💰" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 rounded-xl p-3 text-center"
            >
              <span className="text-lg mb-1 block">{stat.icon}</span>
              <p className="text-xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Skills radar */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-400 mb-3">Skill Distribution</h4>
          <div className="space-y-2">
            {Object.entries(skills).map(([skill, value], i) => {
              const Icon = skillIcons[skill as keyof typeof skillIcons];
              const color = skillColors[skill as keyof typeof skillColors];
              const percentage = (value / maxSkill) * 100;
              
              return (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center",
                    "bg-gradient-to-br",
                    color
                  )}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-400 capitalize">{skill.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="text-white">{value}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                        className={cn("h-full rounded-full bg-gradient-to-r", color)}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Activity calendar (mini version) */}
        <div>
          <h4 className="text-sm font-semibold text-gray-400 mb-3">Activity (30d)</h4>
          <div className="grid grid-cols-10 gap-1">
            {[...Array(30)].map((_, i) => {
              const activity = Math.random();
              return (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className={cn(
                    "w-full aspect-square rounded-sm",
                    activity > 0.7 ? "bg-purple-500" :
                    activity > 0.4 ? "bg-purple-500/60" :
                    activity > 0.2 ? "bg-purple-500/30" :
                    "bg-white/10"
                  )}
                />
              );
            })}
          </div>
        </div>

        {/* Watermark */}
        <div className="absolute bottom-2 right-4 opacity-30">
          <span className="text-xs font-mono text-white">VIBEFORGE NFT</span>
        </div>
      </div>
    </motion.div>
  );
}
