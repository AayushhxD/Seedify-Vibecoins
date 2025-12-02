"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { 
  Lightbulb, 
  PenTool, 
  Palette, 
  Sparkles, 
  Code, 
  FileCode,
  Rocket,
  Lock,
  Check,
  User
} from "lucide-react";
import { useState } from "react";

interface SkillNode {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  status: "locked" | "available" | "completed";
  contributors: number;
  reward: number;
  connections: string[];
}

const skillNodes: SkillNode[] = [
  {
    id: "concept",
    title: "Concept",
    description: "Initial project idea and vision",
    icon: Lightbulb,
    status: "completed",
    contributors: 3,
    reward: 50,
    connections: ["wireframe"],
  },
  {
    id: "wireframe",
    title: "Wireframe",
    description: "Basic layout and structure",
    icon: PenTool,
    status: "completed",
    contributors: 2,
    reward: 100,
    connections: ["ui", "backend"],
  },
  {
    id: "ui",
    title: "UI Design",
    description: "Visual components and styling",
    icon: Palette,
    status: "completed",
    contributors: 5,
    reward: 200,
    connections: ["animation"],
  },
  {
    id: "animation",
    title: "Animations",
    description: "Motion and interactions",
    icon: Sparkles,
    status: "available",
    contributors: 1,
    reward: 150,
    connections: ["final"],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Server logic and APIs",
    icon: Code,
    status: "available",
    contributors: 2,
    reward: 250,
    connections: ["contract"],
  },
  {
    id: "contract",
    title: "Smart Contract",
    description: "Blockchain integration",
    icon: FileCode,
    status: "locked",
    contributors: 0,
    reward: 300,
    connections: ["final"],
  },
  {
    id: "final",
    title: "Final Build",
    description: "Complete project delivery",
    icon: Rocket,
    status: "locked",
    contributors: 0,
    reward: 500,
    connections: [],
  },
];

const nodePositions: Record<string, { x: number; y: number }> = {
  concept: { x: 50, y: 0 },
  wireframe: { x: 50, y: 100 },
  ui: { x: 20, y: 200 },
  animation: { x: 20, y: 300 },
  backend: { x: 80, y: 200 },
  contract: { x: 80, y: 300 },
  final: { x: 50, y: 400 },
};

const statusColors = {
  locked: "from-gray-700 to-gray-800 border-gray-600",
  available: "from-purple-600 to-cyan-600 border-purple-400",
  completed: "from-green-600 to-emerald-600 border-green-400",
};

const statusGlow = {
  locked: "",
  available: "shadow-lg shadow-purple-500/30",
  completed: "shadow-lg shadow-green-500/30",
};

export function SkillTree({ className }: { className?: string }) {
  const [selectedNode, setSelectedNode] = useState<SkillNode | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  return (
    <div className={cn("relative", className)}>
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Project Skill Tree</h2>
        <p className="text-gray-400">Unlock nodes by contributing to each phase</p>
      </div>

      <div className="flex gap-8">
        {/* Tree visualization */}
        <div className="relative flex-1" style={{ height: 500 }}>
          {/* SVG for connections */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
