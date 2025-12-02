import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="border-t border-border py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-primary/10 p-8 sm:p-12 md:p-16">
          {/* Glow effect */}
          <div className="pointer-events-none absolute top-0 right-0 -translate-y-1/2 translate-x-1/2">
            <div className="h-[300px] w-[300px] rounded-full bg-primary/40 blur-[80px]" />
          </div>

          <div className="relative z-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-balance text-2xl font-bold sm:text-3xl md:text-4xl">
                Ready to ship your next product?
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Join thousands of creators earning VibeCoin by contributing to projects they care about.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/login">
                <Button size="lg" className="h-12 px-6">
                  Start Creating
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/docs">
                <Button size="lg" variant="outline" className="h-12 px-6 bg-transparent">
                  Read Docs
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
