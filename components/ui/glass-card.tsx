"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "purple" | "cyan" | "pink" | "yellow" | "green";
  hover?: boolean;
  onClick?: () => void;
}

const glowColors = {
  purple: "hover:shadow-purple-500/20 hover:border-purple-500/50",
  cyan: "hover:shadow-cyan-500/20 hover:border-cyan-500/50",
  pink: "hover:shadow-pink-500/20 hover:border-pink-500/50",
  yellow: "hover:shadow-yellow-500/20 hover:border-yellow-500/50",
  green: "hover:shadow-green-500/20 hover:border-green-500/50",
};

const activeGlowColors = {
  purple: "shadow-purple-500/30 border-purple-500/60",
  cyan: "shadow-cyan-500/30 border-cyan-500/60",
  pink: "shadow-pink-500/30 border-pink-500/60",
  yellow: "shadow-yellow-500/30 border-yellow-500/60",
  green: "shadow-green-500/30 border-green-500/60",
};

export function GlassCard({
  children,
  className,
  glowColor = "purple",
  hover = true,
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -4 } : undefined}
      whileTap={onClick ? { scale: 0.98 } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      onClick={onClick}
      className={cn(
        "relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl",
        "shadow-xl transition-all duration-300",
        hover && glowColors[glowColor],
        onClick && "cursor-pointer",
        className
      )}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

export function GlassCardActive({
  children,
  className,
  glowColor = "purple",
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "relative rounded-2xl border-2 bg-white/5 backdrop-blur-xl",
        "shadow-2xl",
        activeGlowColors[glowColor],
        className
      )}
    >
      {/* Animated border glow */}
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-purple-500 via-cyan-500 to-pink-500 opacity-20 blur-sm animate-pulse" />
      
      <div className="relative z-10 rounded-2xl bg-black/40 h-full">
        {children}
      </div>
    </motion.div>
  );
}
