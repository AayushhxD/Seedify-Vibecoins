"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard, GlassCardActive } from "./ui/glass-card";
import { LiquidButton } from "./ui/liquid-button";
import { 
  Sparkles, 
  GitMerge, 
  Check, 
  X, 
  Zap,
  Eye,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Tile {
  id: string;
  title: string;
  type: "ui" | "animation" | "theme" | "component" | "logic";
  author: string;
  score: number;
  preview: string;
}

const tileTypes = {
  ui: { color: "purple", label: "UI" },
  animation: { color: "cyan", label: "Animation" },
  theme: { color: "pink", label: "Theme" },
  component: { color: "green", label: "Component" },
  logic: { color: "yellow", label: "Logic" },
};

const mockTiles: Tile[] = [
  { id: "1", title: "Hero Section", type: "ui", author: "builder1", score: 85, preview: "🎨" },
  { id: "2", title: "Fade In Effect", type: "animation", author: "builder2", score: 78, preview: "✨" },
  { id: "3", title: "Dark Neon Theme", type: "theme", author: "builder3", score: 92, preview: "🌙" },
  { id: "4", title: "Token Card", type: "component", author: "builder4", score: 88, preview: "💳" },
  { id: "5", title: "Scroll Handler", type: "logic", author: "builder5", score: 75, preview: "⚡" },
  { id: "6", title: "Navigation Bar", type: "ui", author: "builder6", score: 80, preview: "📱" },
  { id: "7", title: "Particle Effect", type: "animation", author: "builder7", score: 95, preview: "🎇" },
  { id: "8", title: "Glassmorphism", type: "theme", author: "builder8", score: 90, preview: "🔮" },
];

export function AIMergeMode() {
  const [selectedTiles, setSelectedTiles] = useState<string[]>([]);
  const [isMerging, setIsMerging] = useState(false);
  const [mergeResult, setMergeResult] = useState<{
    preview: string;
    score: number;
    improvements: string[];
  } | null>(null);

  const toggleTile = (id: string) => {
    if (selectedTiles.includes(id)) {
      setSelectedTiles(selectedTiles.filter((t) => t !== id));
    } else if (selectedTiles.length < 5) {
      setSelectedTiles([...selectedTiles, id]);
    }
  };

  const handleMerge = async () => {
    if (selectedTiles.length < 2) return;
    
    setIsMerging(true);
    
    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 3000));
    
    setMergeResult({
      preview: "🚀",
      score: Math.floor(Math.random() * 15) + 85,
      improvements: [
        "Optimized component structure",
        "Enhanced animation performance",
        "Unified design language",
        "Added accessibility features",
      ],
    });
    
    setIsMerging(false);
  };

  const resetMerge = () => {
    setSelectedTiles([]);
    setMergeResult(null);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 text-purple-400 mb-4"
        >
          <GitMerge className="w-5 h-5" />
          <span className="font-semibold">AI Merge Mode</span>
        </motion.div>
        <h2 className="text-3xl font-bold text-white mb-2">
          Combine Tiles into Magic
        </h2>
        <p className="text-gray-400">
          Select 2-5 tiles and let AI create an enhanced, unified version
        </p>
      </div>

      {/* Selection counter */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <div className="flex items-center gap-2">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                scale: selectedTiles.length > i ? 1.2 : 1,
                backgroundColor: selectedTiles.length > i ? "#8B5CF6" : "rgba(255,255,255,0.1)",
              }}
              className="w-3 h-3 rounded-full"
            />
          ))}
        </div>
        <span className="text-gray-400">
          {selectedTiles.length}/5 selected
        </span>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Tile selection grid */}
        <div className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-4">Available Tiles</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {mockTiles.map((tile) => {
              const isSelected = selectedTiles.includes(tile.id);
              const typeInfo = tileTypes[tile.type];
              
              return (
                <motion.div
                  key={tile.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleTile(tile.id)}
                >
                  <GlassCard
                    className={cn(
                      "p-4 cursor-pointer transition-all",
                      isSelected && "ring-2 ring-purple-500 bg-purple-500/10"
                    )}
                    glowColor={typeInfo.color as any}
                    hover={false}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600/50 to-cyan-600/50 flex items-center justify-center text-2xl">
                          {tile.preview}
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">{tile.title}</h4>
                          <p className="text-sm text-gray-400">by {tile.author}</p>
                        </div>
                      </div>
                      <motion.div
                        animate={{ scale: isSelected ? 1 : 0 }}
                        className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center"
                      >
                        <Check className="w-4 h-4 text-white" />
                      </motion.div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium",
                        `bg-${typeInfo.color}-500/20 text-${typeInfo.color}-400`
                      )}>
                        {typeInfo.label}
                      </span>
                      <div className="flex items-center gap-1 text-yellow-400">
                        <Zap className="w-4 h-4" />
                        <span className="text-sm font-medium">{tile.score}</span>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Merge panel */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Merge Preview</h3>
          <GlassCardActive glowColor="purple" className="p-6">
            <AnimatePresence mode="wait">
              {mergeResult ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center"
                >
                  {/* Result preview */}
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-purple-600 to-cyan-600 flex items-center justify-center text-5xl mb-4"
                  >
                    {mergeResult.preview}
                  </motion.div>
                  
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-yellow-400" />
                    <span className="text-2xl font-bold text-white">Score: {mergeResult.score}</span>
                  </div>

                  <div className="text-left bg-white/5 rounded-xl p-4 mb-4">
                    <h5 className="text-sm font-semibold text-gray-400 mb-2">AI Improvements:</h5>
                    <ul className="space-y-2">
                      {mergeResult.improvements.map((imp, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center gap-2 text-sm text-gray-300"
                        >
                          <Check className="w-4 h-4 text-green-400" />
                          {imp}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-2">
                    <LiquidButton variant="secondary" onClick={resetMerge} className="flex-1">
                      <X className="w-4 h-4 mr-2" />
                      Reset
                    </LiquidButton>
                    <LiquidButton variant="success" className="flex-1">
                      <Check className="w-4 h-4 mr-2" />
                      Accept
                    </LiquidButton>
                  </div>
                </motion.div>
              ) : isMerging ? (
                <motion.div
                  key="merging"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-8"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 mx-auto mb-4 rounded-full border-4 border-purple-500/30 border-t-purple-500"
                  />
                  <p className="text-white font-semibold mb-2">AI Processing...</p>
                  <p className="text-sm text-gray-400">Analyzing and merging tiles</p>
                  
                  {/* Processing steps */}
                  <div className="mt-4 space-y-2">
                    {["Analyzing structures...", "Finding patterns...", "Optimizing output..."].map((step, i) => (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.8 }}
                        className="text-xs text-purple-400"
                      >
                        {step}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="selection"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Selected tiles preview */}
                  <div className="flex flex-wrap gap-2 justify-center mb-6 min-h-[100px]">
                    <AnimatePresence>
                      {selectedTiles.length === 0 ? (
                        <div className="flex items-center justify-center text-gray-500 text-sm">
                          Select tiles to merge
                        </div>
                      ) : (
                        selectedTiles.map((id, i) => {
                          const tile = mockTiles.find((t) => t.id === id);
                          if (!tile) return null;
                          
                          return (
                            <motion.div
                              key={id}
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              exit={{ scale: 0, rotate: 180 }}
                              className="relative"
                            >
                              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-600/50 to-cyan-600/50 flex items-center justify-center text-2xl">
                                {tile.preview}
                              </div>
                              {i < selectedTiles.length - 1 && (
                                <ArrowRight className="absolute -right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400" />
                              )}
                            </motion.div>
                          );
                        })
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Merge visualization */}
                  {selectedTiles.length >= 2 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center mb-4"
                    >
                      <ArrowRight className="w-6 h-6 text-purple-400 mx-auto rotate-90 mb-2" />
                      <div className="w-16 h-16 mx-auto rounded-xl bg-gradient-to-br from-purple-600 to-cyan-600 flex items-center justify-center">
                        <Sparkles className="w-8 h-8 text-white" />
                      </div>
                    </motion.div>
                  )}

                  <LiquidButton
                    onClick={handleMerge}
                    disabled={selectedTiles.length < 2}
                    className="w-full"
                  >
                    <GitMerge className="w-5 h-5 mr-2" />
                    Merge {selectedTiles.length} Tiles
                  </LiquidButton>

                  {selectedTiles.length < 2 && (
                    <p className="text-xs text-gray-500 text-center mt-2">
                      Select at least 2 tiles to merge
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCardActive>
        </div>
      </div>
    </div>
  );
}
