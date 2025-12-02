export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Create a Project",
      description: "Define your vision, break it into modular tiles, and set rewards. Deposit VibeCoin into escrow.",
    },
    {
      number: "02",
      title: "Contributors Submit Tiles",
      description: "Artists, devs, and writers claim tiles and submit their work. Upload files, code, or content.",
    },
    {
      number: "03",
      title: "AI Forge Integrates",
      description:
        "Our AI verifies submissions, generates integration code, and packages everything into a deployable artifact.",
    },
    {
      number: "04",
      title: "Community Votes",
      description: "Token holders stake VibeCoin to vote on the best submissions. Top contributors get higher rewards.",
    },
    {
      number: "05",
      title: "Ship & Earn",
      description: "Accepted contributions trigger on-chain payouts. Receive VibeCoin and fractional NFT ownership.",
    },
  ]

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-16">
          <h2 className="text-balance text-3xl font-bold sm:text-4xl">How VibeForge works</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">From idea to shipped product in five simple steps.</p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 hidden h-full w-px bg-border md:block" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={step.number} className="relative flex gap-8">
                {/* Number badge */}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary bg-background font-mono text-sm font-bold text-primary">
                  {step.number}
                </div>

                {/* Content */}
                <div className="pb-8">
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 max-w-lg text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
