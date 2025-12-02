"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-32 pb-20">
      {/* Background glow effect */}
      <div className="pointer-events-none absolute top-0 right-0 -translate-y-1/4 translate-x-1/4">
        <div className="h-[600px] w-[600px] rounded-full bg-primary/30 blur-[120px]" />
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4">
        <div className="h-[400px] w-[400px] rounded-full bg-accent/20 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start gap-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Co-Creation</span>
          </div>

          {/* Main headline */}
          <h1 className="max-w-4xl text-balance text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
            Ship products
            <br />
            <span className="text-primary">together.</span>
          </h1>

          {/* Subheadline */}
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            VibeForge is the on-chain co-creation studio where creators launch modular projects, contributors submit
            verified tiles, and AI stitches everything into deployable products. Earn VibeCoin for every accepted
            contribution.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/login">
              <Button size="lg" className="h-12 px-6 text-base">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/explore">
              <Button size="lg" variant="outline" className="h-12 px-6 text-base bg-transparent">
                Explore Projects
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-8 flex flex-wrap items-center gap-8 border-t border-border pt-8 sm:gap-12">
            <div>
              <p className="text-3xl font-bold tabular-nums">2.4K+</p>
              <p className="text-sm text-muted-foreground">Active Creators</p>
            </div>
            <div>
              <p className="text-3xl font-bold tabular-nums">12.8K</p>
              <p className="text-sm text-muted-foreground">Tiles Shipped</p>
            </div>
            <div>
              <p className="text-3xl font-bold tabular-nums">$890K</p>
              <p className="text-sm text-muted-foreground">Rewards Paid</p>
            </div>
            <div>
              <p className="text-3xl font-bold tabular-nums">98%</p>
              <p className="text-sm text-muted-foreground">AI Verification</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
