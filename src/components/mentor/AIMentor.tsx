'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import LiquidButton from '../ui/LiquidButton';

type TileType = 'react' | 'css' | 'contract' | 'svg' | 'content';

interface GeneratedTile {
  type: TileType;
  title: string;
  code: string;
  preview: string;
}

const tileTypeInfo: Record<TileType, { icon: string; label: string; color: string }> = {
  react: { icon: '⚛️', label: 'React Component', color: 'from-cyan-500 to-blue-500' },
  css: { icon: '🎨', label: 'CSS Theme', color: 'from-pink-500 to-purple-500' },
  contract: { icon: '📜', label: 'Smart Contract', color: 'from-yellow-500 to-orange-500' },
  svg: { icon: '✨', label: 'SVG Icon', color: 'from-green-500 to-teal-500' },
  content: { icon: '📝', label: 'Content Piece', color: 'from-purple-500 to-pink-500' },
};

export default function AIMentor() {
  const [input, setInput] = useState('');
  const [inputType, setInputType] = useState<'text' | 'sketch' | 'idea'>('idea');
  const [selectedOutput, setSelectedOutput] = useState<TileType>('react');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedTile, setGeneratedTile] = useState<GeneratedTile | null>(null);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  const handleGenerate = async () => {
    if (!input.trim()) return;

    setIsGenerating(true);
    setStep(3);

    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 3000));

    const mockGeneratedCode: Record<TileType, string> = {
      react: `// Generated React Component
import { useState } from 'react';

export default function ${input.replace(/\s+/g, '')}() {
  const [isActive, setIsActive] = useState(false);
  
  return (
    <div className="p-6 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500">
      <h2 className="text-2xl font-bold text-white">${input}</h2>
      <button 
        onClick={() => setIsActive(!isActive)}
        className="mt-4 px-4 py-2 bg-white/20 rounded-lg"
      >
        {isActive ? 'Active' : 'Click me'}
      </button>
    </div>
  );
}`,
      css: `/* Generated CSS Theme */
.${input.toLowerCase().replace(/\s+/g, '-')}-theme {
  --primary: #bf00ff;
  --secondary: #00fff0;
  --background: #0a0a0f;
  --surface: rgba(255, 255, 255, 0.05);
  --text: #ffffff;
  --text-muted: rgba(255, 255, 255, 0.6);
  
  background: var(--background);
  color: var(--text);
}

.${input.toLowerCase().replace(/\s+/g, '-')}-card {
  background: var(--surface);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  backdrop-filter: blur(20px);
}`,
      contract: `// Generated Solidity Contract
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract ${input.replace(/\s+/g, '')} {
    mapping(address => uint256) public balances;
    
    event Deposit(address indexed user, uint256 amount);
    event Withdraw(address indexed user, uint256 amount);
    
    function deposit() external payable {
        balances[msg.sender] += msg.value;
        emit Deposit(msg.sender, msg.value);
    }
    
    function withdraw(uint256 amount) external {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        balances[msg.sender] -= amount;
        payable(msg.sender).transfer(amount);
        emit Withdraw(msg.sender, amount);
    }
}`,
      svg: `<!-- Generated SVG Icon -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#bf00ff"/>
      <stop offset="100%" style="stop-color:#00fff0"/>
    </linearGradient>
  </defs>
  <circle cx="50" cy="50" r="45" stroke="url(#grad)" stroke-width="2"/>
  <path d="M30 50 L45 65 L70 35" stroke="url(#grad)" stroke-width="4" stroke-linecap="round"/>
</svg>`,
      content: `# ${input}

## Overview
This is an AI-generated content piece based on your idea.

### Key Features
- Feature one with detailed description
- Feature two with benefits
- Feature three with use cases

### Getting Started
Follow these steps to implement this in your project...

### Conclusion
This tile brings value by solving the core problem you described.`,
    };

    setGeneratedTile({
      type: selectedOutput,
      title: input,
      code: mockGeneratedCode[selectedOutput],
      preview: tileTypeInfo[selectedOutput].icon,
    });

    setIsGenerating(false);
    setStep(4);
  };

  const resetFlow = () => {
    setStep(1);
    setInput('');
    setGeneratedTile(null);
  };

  const goToStep2 = () => {
    if (input.trim()) {
      setStep(2);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center text-4xl"
        >
          🤖
        </motion.div>
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          AI Mentor Mode
        </h1>
        <p className="text-gray-400">
          Don&apos;t know how to contribute? Let AI transform your ideas into valid tiles
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-4 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <motion.div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step >= s
                  ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white'
                  : 'bg-gray-800 text-gray-500'
              }`}
              animate={{ scale: step === s ? 1.1 : 1 }}
            >
              {s === 3 && step === 4 ? '✓' : s}
            </motion.div>
            {s < 3 && (
              <div
                className={`w-12 h-1 mx-2 rounded ${
                  step > s ? 'bg-gradient-to-r from-purple-500 to-cyan-500' : 'bg-gray-800'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Input */}
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <GlassCard>
              <h3 className="text-xl font-semibold mb-4 text-white">What&apos;s your idea?</h3>
              
              {/* Input type selector */}
              <div className="flex gap-2 mb-4">
                {(['idea', 'text', 'sketch'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setInputType(type)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      inputType === type
                        ? 'bg-purple-500 text-white'
                        : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                    }`}
                  >
                    {type === 'idea' && '💡 Idea'}
                    {type === 'text' && '📝 Description'}
                    {type === 'sketch' && '✏️ Sketch'}
                  </button>
                ))}
              </div>

              {/* Input area */}
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  inputType === 'idea'
                    ? 'e.g., A glowing button that pulses when hovered...'
                    : inputType === 'text'
                    ? 'Describe your component in detail...'
                    : 'Describe your sketch or upload an image...'
                }
                className="w-full h-32 p-4 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 resize-none"
              />

              <div className="flex justify-end mt-4">
                <LiquidButton onClick={goToStep2} disabled={!input.trim()}>
                  Next: Select Output
                </LiquidButton>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Step 2: Select Output */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <GlassCard>
              <h3 className="text-xl font-semibold mb-4 text-white">Select Output Type</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {(Object.keys(tileTypeInfo) as TileType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedOutput(type)}
                    className={`p-4 rounded-xl text-sm font-medium transition-all flex flex-col items-center gap-2 ${
                      selectedOutput === type
                        ? `bg-gradient-to-br ${tileTypeInfo[type].color} text-white`
                        : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                    }`}
                  >
                    <span className="text-2xl">{tileTypeInfo[type].icon}</span>
                    {tileTypeInfo[type].label}
                  </button>
                ))}
              </div>
              <div className="flex justify-between mt-4">
                <LiquidButton variant="secondary" onClick={() => setStep(1)}>
                  Back
                </LiquidButton>
                <LiquidButton onClick={handleGenerate}>
                  Generate {tileTypeInfo[selectedOutput].label}
                </LiquidButton>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Step 3: Generating */}
        {step === 3 && isGenerating && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <GlassCard>
              <h3 className="text-xl font-semibold mb-4 text-white text-center">
                AI is forging your tile...
              </h3>
              <div className="flex justify-center items-center h-48">
                <motion.div
                  className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-4xl"
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ 
                    rotate: { repeat: Infinity, duration: 2, ease: 'linear' },
                    scale: { repeat: Infinity, duration: 1 },
                  }}
                >
                  {tileTypeInfo[selectedOutput].icon}
                </motion.div>
              </div>
              <p className="text-center text-gray-400">
                Generating {tileTypeInfo[selectedOutput].label} from your idea...
              </p>
            </GlassCard>
          </motion.div>
        )}

        {/* Step 4: Result */}
        {step === 4 && generatedTile && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <GlassCard glow="cyan">
              <div className="flex items-center gap-4 mb-4">
                <motion.div 
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tileTypeInfo[generatedTile.type].color} flex items-center justify-center text-2xl`}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', damping: 10 }}
                >
                  {tileTypeInfo[generatedTile.type].icon}
                </motion.div>
                <div>
                  <h4 className="text-lg font-bold text-white">{generatedTile.title}</h4>
                  <p className="text-gray-400">{tileTypeInfo[generatedTile.type].label}</p>
                </div>
              </div>
              <pre className="bg-gray-800/80 p-4 rounded-xl text-sm text-gray-300 overflow-auto max-h-80 border border-gray-700">
                <code>{generatedTile.code}</code>
              </pre>
              <div className="flex justify-between mt-6">
                <LiquidButton variant="secondary" onClick={resetFlow}>
                  Start Over
                </LiquidButton>
                <LiquidButton variant="neon">
                  Submit as Tile
                </LiquidButton>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
