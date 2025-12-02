'use client';

import { useState } from 'react';
import CosmicBackground from '@/components/ui/CosmicBackground';
import LiquidButton from '@/components/ui/LiquidButton';
import GlassCard from '@/components/ui/GlassCard';
import DynamicNFT from '@/components/reputation/DynamicNFT';
import MergeMode from '@/components/merge/MergeMode';
import AIMentor from '@/components/mentor/AIMentor';
import BuilderFeed from '@/components/feed/BuilderFeed';

type Tab = 'home' | 'merge' | 'mentor' | 'feed' | 'nft';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  return (
    <main className="min-h-screen relative">
      <CosmicBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-4">
        <GlassCard className="max-w-4xl mx-auto !p-2">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent px-4">
              VibeForge
            </div>
            <div className="flex gap-2">
              {(['home', 'merge', 'mentor', 'feed', 'nft'] as Tab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                    activeTab === tab
                      ? 'bg-purple-500 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </GlassCard>
      </nav>

      {/* Content */}
      <div className="relative z-10 pt-24 pb-8">
        {activeTab === 'home' && (
          <div className="max-w-6xl mx-auto px-4">
            {/* Hero Section */}
            <div className="text-center py-20">
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
                  Build Together
                </span>
                <br />
                <span className="text-white">Ship Faster</span>
              </h1>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                AI-powered collaborative building platform where every contribution earns reputation and rewards
              </p>
              <div className="flex justify-center gap-4">
                <LiquidButton size="lg" onClick={() => setActiveTab('mentor')}>
                  Start Building
                </LiquidButton>
                <LiquidButton variant="secondary" size="lg" onClick={() => setActiveTab('merge')}>
                  Explore Merges
                </LiquidButton>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <GlassCard glow="purple" hover onClick={() => setActiveTab('mentor')}>
                <div className="text-4xl mb-4">🤖</div>
                <h3 className="text-xl font-bold text-white mb-2">AI Mentor</h3>
                <p className="text-gray-400">
                  Transform ideas into code with AI assistance
                </p>
              </GlassCard>
              
              <GlassCard glow="cyan" hover onClick={() => setActiveTab('merge')}>
                <div className="text-4xl mb-4">🔮</div>
                <h3 className="text-xl font-bold text-white mb-2">Merge Mode</h3>
                <p className="text-gray-400">
                  Combine tiles into enhanced creations
                </p>
              </GlassCard>
              
              <GlassCard glow="pink" hover onClick={() => setActiveTab('nft')}>
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-bold text-white mb-2">Dynamic NFT</h3>
                <p className="text-gray-400">
                  Your reputation evolves with contributions
                </p>
              </GlassCard>
            </div>
          </div>
        )}

        {activeTab === 'merge' && <MergeMode />}
        
        {activeTab === 'mentor' && <AIMentor />}
        
        {activeTab === 'feed' && <BuilderFeed />}
        
        {activeTab === 'nft' && (
          <div className="flex justify-center items-center min-h-[60vh]">
            <DynamicNFT />
          </div>
        )}
      </div>
    </main>
  );
}
