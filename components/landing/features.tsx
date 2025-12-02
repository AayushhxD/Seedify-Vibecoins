import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Cpu, Users, Coins, Shield, Zap, Layers } from "lucide-react"

const features = [
  {
    icon: Cpu,
    title: "AI Forge Integration",
    description:
      "Our AI automatically integrates submitted tiles, generates code, and verifies quality so anyone can ship.",
  },
  {
    icon: Users,
    title: "Modular Collaboration",
    description:
      "Break projects into tiles — UI, art, content, code, contracts. Contributors claim and submit verified pieces.",
  },
  {
    icon: Coins,
    title: "On-Chain Payouts",
    description:
      "Milestone funding via smart contracts. VibeCoin rewards distributed based on votes and AI verification scores.",
  },
  {
    icon: Shield,
    title: "Quality Verification",
    description:
      "AI scoring combined with community voting ensures only high-quality contributions make it to production.",
  },
  {
    icon: Zap,
    title: "Fast Shipping",
    description: "Go from idea to deployed product in days, not months. AI handles integration, you focus on creation.",
  },
  {
    icon: Layers,
    title: "Fractionalized NFTs",
    description:
      "Contributors receive fractional ownership of finished products as NFTs. Participate in project success.",
  },
]

export function Features() {
  return (
    <section className="border-t border-border bg-card py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-16 text-center">
          <h2 className="text-balance text-3xl font-bold sm:text-4xl">Everything you need to co-create</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From project creation to on-chain payouts, VibeForge handles the complexity so you can focus on building.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="border-border bg-secondary/50 transition-colors hover:bg-secondary">
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
