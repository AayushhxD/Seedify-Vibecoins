"use client"

import { use, useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { TileCard } from "@/components/tile-card"
import { SubmitTileModal } from "@/components/submit-tile-modal"
import { useProjects } from "@/lib/projects-context"
import { useAuth } from "@/lib/auth-context"
import { ArrowLeft, Users, Clock, Coins, CheckCircle, CircleDashed, Vote, Eye } from "lucide-react"
import type { Tile } from "@/lib/types"

const statusColors = {
  draft: "bg-muted text-muted-foreground",
  active: "bg-accent/20 text-accent",
  voting: "bg-primary/20 text-primary",
  completed: "bg-green-500/20 text-green-400",
  cancelled: "bg-destructive/20 text-destructive",
}

export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { getProject, getTilesForProject } = useProjects()
  const { user } = useAuth()

  const [selectedTile, setSelectedTile] = useState<Tile | null>(null)
  const [showSubmitModal, setShowSubmitModal] = useState(false)

  const project = getProject(id)
  const tiles = getTilesForProject(id)

  if (!project) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="flex min-h-[80vh] items-center justify-center">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Project Not Found</CardTitle>
              <CardDescription>The project you&apos;re looking for doesn&apos;t exist.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/explore">
                <Button className="w-full">Browse Projects</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  const openTiles = tiles.filter((t) => t.status === "open")
  const submittedTiles = tiles.filter((t) => t.status === "submitted" || t.status === "reviewing")
  const completedTiles = tiles.filter((t) => t.status === "accepted")
  const progress = tiles.length > 0 ? (completedTiles.length / tiles.length) * 100 : 0
  const daysLeft = Math.ceil((project.deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24))

  const handleSubmitClick = (tile: Tile) => {
    setSelectedTile(tile)
    setShowSubmitModal(true)
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6">
        <Link
          href="/explore"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Explore
        </Link>

        {/* Project Header */}
        <div className="mb-8">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Badge className={statusColors[project.status]}>{project.status}</Badge>
            {project.creatorAddress && (
              <span className="font-mono text-sm text-muted-foreground">by {project.creatorAddress}</span>
            )}
          </div>

          <h1 className="text-3xl font-bold sm:text-4xl">{project.title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{project.description}</p>

          {/* Stats */}
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <Coins className="h-5 w-5 text-primary" />
              <span className="font-semibold">
                {project.totalReward.toLocaleString()} {project.currency}
              </span>
              <span className="text-muted-foreground">total reward</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-accent" />
              <span className="font-semibold">{project.contributors}</span>
              <span className="text-muted-foreground">contributors</span>
            </div>
            <div className="flex items-center gap-2">
              <Vote className="h-5 w-5 text-primary" />
              <span className="font-semibold">{project.votes}</span>
              <span className="text-muted-foreground">votes</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <span className="font-semibold">{daysLeft}</span>
              <span className="text-muted-foreground">days left</span>
            </div>
          </div>

          {/* Progress + View Submissions */}
          <div className="mt-6 flex flex-wrap items-end gap-6">
            <div className="max-w-md flex-1">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Project Progress</span>
                <span className="font-medium">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
            <Link href={`/project/${id}/submissions`}>
              <Button variant="outline" size="sm">
                <Eye className="mr-2 h-4 w-4" />
                View All Submissions
              </Button>
            </Link>
          </div>
        </div>

        {/* Tiles */}
        <Tabs defaultValue="open" className="mt-8">
          <TabsList>
            <TabsTrigger value="open" className="gap-2">
              <CircleDashed className="h-4 w-4" />
              Open ({openTiles.length})
            </TabsTrigger>
            <TabsTrigger value="in-progress" className="gap-2">
              <Clock className="h-4 w-4" />
              In Progress ({submittedTiles.length})
            </TabsTrigger>
            <TabsTrigger value="completed" className="gap-2">
              <CheckCircle className="h-4 w-4" />
              Completed ({completedTiles.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="open" className="mt-6">
            {openTiles.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {openTiles.map((tile) => (
                  <TileCard
                    key={tile.id}
                    tile={tile}
                    currency={project.currency}
                    onSubmit={() => handleSubmitClick(tile)}
                    canSubmit={!!user}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-border py-12 text-center">
                <p className="text-muted-foreground">No open tiles available</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="in-progress" className="mt-6">
            {submittedTiles.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {submittedTiles.map((tile) => (
                  <TileCard key={tile.id} tile={tile} currency={project.currency} />
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-border py-12 text-center">
                <p className="text-muted-foreground">No tiles in progress</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="completed" className="mt-6">
            {completedTiles.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {completedTiles.map((tile) => (
                  <TileCard key={tile.id} tile={tile} currency={project.currency} />
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-border py-12 text-center">
                <p className="text-muted-foreground">No completed tiles yet</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      <Footer />

      {selectedTile && (
        <SubmitTileModal
          tile={selectedTile}
          currency={project.currency}
          open={showSubmitModal}
          onOpenChange={setShowSubmitModal}
        />
      )}
    </div>
  )
}
