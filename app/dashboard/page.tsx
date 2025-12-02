"use client"
import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { useProjects } from "@/lib/projects-context"
import { Plus, Coins, FolderKanban, FileCode, TrendingUp, ExternalLink } from "lucide-react"

const statusColors = {
  draft: "bg-muted text-muted-foreground",
  active: "bg-accent/20 text-accent",
  voting: "bg-primary/20 text-primary",
  completed: "bg-green-500/20 text-green-400",
  cancelled: "bg-destructive/20 text-destructive",
}

export default function DashboardPage() {
  const { user } = useAuth()
  const { projects } = useProjects()

  // Filter projects by user
  const myProjects = projects.filter((p) => p.creatorId === user?.id)
  const contributedProjects = projects.filter((p) => p.creatorId !== user?.id)

  const stats = {
    totalProjects: myProjects.length,
    contributions: 12, // Mock data
    earnings: 2450, // Mock data
    reputation: 87, // Mock data
  }

  if (!user) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="flex min-h-[80vh] items-center justify-center">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Sign In Required</CardTitle>
              <CardDescription>You need to be signed in to access your dashboard.</CardDescription>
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

      <main className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="mt-1 text-muted-foreground">Welcome back, {user.displayName}</p>
          </div>
          <Link href="/create-project">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Project
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">My Projects</CardTitle>
              <FolderKanban className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.totalProjects}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Contributions</CardTitle>
              <FileCode className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.contributions}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Earnings</CardTitle>
              <Coins className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.earnings.toLocaleString()} VIBE</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Reputation</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.reputation}%</p>
            </CardContent>
          </Card>
        </div>

        {/* Projects Tabs */}
        <Tabs defaultValue="my-projects">
          <TabsList>
            <TabsTrigger value="my-projects">My Projects</TabsTrigger>
            <TabsTrigger value="contributions">Contributions</TabsTrigger>
          </TabsList>

          <TabsContent value="my-projects" className="mt-6">
            {myProjects.length > 0 ? (
              <div className="space-y-4">
                {myProjects.map((project) => (
                  <Card key={project.id} className="border-border bg-card">
                    <CardContent className="flex items-center justify-between p-4">
                      <div className="flex-1">
                        <div className="mb-1 flex items-center gap-2">
                          <h3 className="font-semibold">{project.title}</h3>
                          <Badge className={statusColors[project.status]}>{project.status}</Badge>
                        </div>
                        <p className="line-clamp-1 text-sm text-muted-foreground">{project.description}</p>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span>
                          {project.totalReward} {project.currency}
                        </span>
                        <Link href={`/project/${project.id}`}>
                          <Button variant="ghost" size="sm">
                            View
                            <ExternalLink className="ml-2 h-3 w-3" />
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-border py-12 text-center">
                <p className="mb-4 text-muted-foreground">You haven&apos;t created any projects yet</p>
                <Link href="/create-project">
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Your First Project
                  </Button>
                </Link>
              </div>
            )}
          </TabsContent>

          <TabsContent value="contributions" className="mt-6">
            {contributedProjects.length > 0 ? (
              <div className="space-y-4">
                {contributedProjects.map((project) => (
                  <Card key={project.id} className="border-border bg-card">
                    <CardContent className="flex items-center justify-between p-4">
                      <div className="flex-1">
                        <h3 className="mb-1 font-semibold">{project.title}</h3>
                        <p className="line-clamp-1 text-sm text-muted-foreground">{project.description}</p>
                      </div>
                      <Link href={`/project/${project.id}`}>
                        <Button variant="ghost" size="sm">
                          View
                          <ExternalLink className="ml-2 h-3 w-3" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-border py-12 text-center">
                <p className="mb-4 text-muted-foreground">You haven&apos;t contributed to any projects yet</p>
                <Link href="/explore">
                  <Button variant="outline">Explore Projects</Button>
                </Link>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
