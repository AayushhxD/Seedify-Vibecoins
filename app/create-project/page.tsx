"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/lib/auth-context"
import { useProjects } from "@/lib/projects-context"
import { ArrowLeft, Plus, Trash2, Loader2 } from "lucide-react"
import type { Tile } from "@/lib/types"

interface TileForm {
  title: string
  description: string
  type: Tile["type"]
  reward: number
  deadlineDays: number
}

const tileTypes = [
  { value: "ui", label: "UI Component" },
  { value: "art", label: "Art / Visual Asset" },
  { value: "content", label: "Content / Copy" },
  { value: "code", label: "Code Module" },
  { value: "contract", label: "Smart Contract" },
]

export default function CreateProjectPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { createProject, createTile } = useProjects()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [totalReward, setTotalReward] = useState("")
  const [currency, setCurrency] = useState<"VIBE" | "ETH">("VIBE")
  const [deadlineDays, setDeadlineDays] = useState("30")
  const [tiles, setTiles] = useState<TileForm[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const addTile = () => {
    setTiles((prev) => [
      ...prev,
      {
        title: "",
        description: "",
        type: "ui",
        reward: 0,
        deadlineDays: 7,
      },
    ])
  }

  const updateTile = (index: number, updates: Partial<TileForm>) => {
    setTiles((prev) => prev.map((t, i) => (i === index ? { ...t, ...updates } : t)))
  }

  const removeTile = (index: number) => {
    setTiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setIsSubmitting(true)

    try {
      const deadline = new Date()
      deadline.setDate(deadline.getDate() + Number.parseInt(deadlineDays))

      const project = createProject({
        title,
        description,
        creatorId: user.id,
        creatorAddress: user.walletAddress,
        status: "active",
        totalReward: Number.parseFloat(totalReward),
        currency,
        deadline,
      })

      // Create tiles for the project
      for (const tile of tiles) {
        const tileDeadline = new Date()
        tileDeadline.setDate(tileDeadline.getDate() + tile.deadlineDays)

        createTile({
          projectId: project.id,
          title: tile.title,
          description: tile.description,
          type: tile.type,
          status: "open",
          reward: tile.reward,
          deadline: tileDeadline,
        })
      }

      router.push(`/project/${project.id}`)
    } catch (error) {
      console.error("Failed to create project:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="flex min-h-[80vh] items-center justify-center">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Sign In Required</CardTitle>
              <CardDescription>You need to be signed in to create a project.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/login">
                <Button className="w-full">Sign In</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-3xl px-4 pt-24 pb-16 sm:px-6">
        <Link
          href="/explore"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Explore
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold">Create Project</h1>
          <p className="mt-2 text-muted-foreground">
            Define your project and break it into modular tiles for contributors
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Project Details */}
          <Card>
            <CardHeader>
              <CardTitle>Project Details</CardTitle>
              <CardDescription>Basic information about your project</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Project Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., DeFi Portfolio Dashboard"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your project, what you're building, and what kind of contributions you need..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="reward">Total Reward</Label>
                  <Input
                    id="reward"
                    type="number"
                    placeholder="5000"
                    value={totalReward}
                    onChange={(e) => setTotalReward(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select value={currency} onValueChange={(v) => setCurrency(v as "VIBE" | "ETH")}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="VIBE">VIBE</SelectItem>
                      <SelectItem value="ETH">ETH</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deadline">Duration (days)</Label>
                  <Input
                    id="deadline"
                    type="number"
                    placeholder="30"
                    value={deadlineDays}
                    onChange={(e) => setDeadlineDays(e.target.value)}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tiles */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Project Tiles</CardTitle>
                  <CardDescription>Break your project into modular, contributable pieces</CardDescription>
                </div>
                <Button type="button" variant="outline" size="sm" onClick={addTile}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Tile
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {tiles.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border py-8 text-center">
                  <p className="text-sm text-muted-foreground">
                    No tiles yet. Add tiles to define what contributions you need.
                  </p>
                  <Button type="button" variant="ghost" size="sm" onClick={addTile} className="mt-2">
                    <Plus className="mr-2 h-4 w-4" />
                    Add First Tile
                  </Button>
                </div>
              ) : (
                tiles.map((tile, index) => (
                  <div key={index} className="rounded-lg border border-border bg-secondary/30 p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Tile #{index + 1}</span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeTile(index)}
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label>Title</Label>
                          <Input
                            placeholder="e.g., Portfolio Balance Card"
                            value={tile.title}
                            onChange={(e) => updateTile(index, { title: e.target.value })}
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Type</Label>
                          <Select
                            value={tile.type}
                            onValueChange={(v) => updateTile(index, { type: v as Tile["type"] })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {tileTypes.map((type) => (
                                <SelectItem key={type.value} value={type.value}>
                                  {type.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea
                          placeholder="Describe what this tile should deliver..."
                          value={tile.description}
                          onChange={(e) => updateTile(index, { description: e.target.value })}
                          rows={2}
                          required
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label>Reward ({currency})</Label>
                          <Input
                            type="number"
                            placeholder="500"
                            value={tile.reward || ""}
                            onChange={(e) => updateTile(index, { reward: Number.parseFloat(e.target.value) || 0 })}
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Deadline (days)</Label>
                          <Input
                            type="number"
                            placeholder="7"
                            value={tile.deadlineDays}
                            onChange={(e) => updateTile(index, { deadlineDays: Number.parseInt(e.target.value) || 7 })}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex items-center justify-end gap-4">
            <Link href="/explore">
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
            <Button type="submit" disabled={isSubmitting || !title || !description || !totalReward}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Project
            </Button>
          </div>
        </form>
      </main>
    </div>
  )
}
