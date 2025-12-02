"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { useProjects } from "@/lib/projects-context"
import {
  Shield,
  CheckCircle,
  XCircle,
  Clock,
  Coins,
  Users,
  TrendingUp,
  AlertTriangle,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"

// Mock pending payouts for demo
const mockPendingPayouts = [
  {
    id: "p1",
    projectTitle: "DeFi Portfolio Dashboard",
    tileTitle: "Portfolio Balance Card",
    contributor: "0xabc...123",
    amount: 500,
    currency: "VIBE",
    aiScore: 0.92,
    votes: 145,
    status: "pending",
  },
  {
    id: "p2",
    projectTitle: "NFT Generative Art",
    tileTitle: "Trait Generator Module",
    contributor: "0xdef...456",
    amount: 800,
    currency: "VIBE",
    aiScore: 0.88,
    votes: 89,
    status: "pending",
  },
]

const mockFlaggedSubmissions = [
  {
    id: "f1",
    projectTitle: "DAO Governance Framework",
    tileTitle: "Voting Contract",
    contributor: "0x789...abc",
    aiScore: 0.65,
    reason: "Low AI verification score - potential quality issues",
  },
]

export default function AdminPage() {
  const { user } = useAuth()
  const { projects } = useProjects()
  const [pendingPayouts, setPendingPayouts] = useState(mockPendingPayouts)
  const [aiThreshold, setAiThreshold] = useState("85")

  // Platform stats
  const stats = {
    totalProjects: projects.length,
    activeProjects: projects.filter((p) => p.status === "active").length,
    totalPaid: 125000,
    pendingPayouts: pendingPayouts.length,
    totalUsers: 2431,
    platformFees: 3125,
  }

  const handleApprove = (payoutId: string) => {
    setPendingPayouts((prev) => prev.filter((p) => p.id !== payoutId))
    // In production: Call smart contract to release payout
  }

  const handleReject = (payoutId: string) => {
    setPendingPayouts((prev) => prev.filter((p) => p.id !== payoutId))
    // In production: Mark submission as rejected
  }

  if (!user) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="flex min-h-[80vh] items-center justify-center">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Admin Access Required</CardTitle>
              <CardDescription>Sign in with an admin account to access this page.</CardDescription>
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
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Shield className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Manage payouts, review flagged content, and monitor platform health
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Projects</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.totalProjects}</p>
              <p className="text-xs text-muted-foreground">{stats.activeProjects} active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Paid Out</CardTitle>
              <Coins className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.totalPaid.toLocaleString()} VIBE</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Platform Fees</CardTitle>
              <Coins className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.platformFees.toLocaleString()} VIBE</p>
              <p className="text-xs text-muted-foreground">2.5% of payouts</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="payouts">
          <TabsList>
            <TabsTrigger value="payouts" className="gap-2">
              <Clock className="h-4 w-4" />
              Pending Payouts ({pendingPayouts.length})
            </TabsTrigger>
            <TabsTrigger value="flagged" className="gap-2">
              <AlertTriangle className="h-4 w-4" />
              Flagged ({mockFlaggedSubmissions.length})
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="payouts" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Pending Payouts</CardTitle>
                <CardDescription>
                  Review and approve milestone payouts. Auto-approved if AI score ≥ {aiThreshold}% and votes ≥ 100 VIBE.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {pendingPayouts.length > 0 ? (
                  <div className="space-y-4">
                    {pendingPayouts.map((payout) => (
                      <div
                        key={payout.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-secondary/30 p-4"
                      >
                        <div className="flex-1">
                          <div className="mb-1 flex flex-wrap items-center gap-2">
                            <span className="font-medium">{payout.tileTitle}</span>
                            <Badge className="bg-primary/20 text-primary">
                              {payout.amount} {payout.currency}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {payout.projectTitle} • Contributor: <span className="font-mono">{payout.contributor}</span>
                          </p>
                          <div className="mt-2 flex items-center gap-4 text-sm">
                            <span className={payout.aiScore >= 0.85 ? "text-green-400" : "text-yellow-400"}>
                              AI: {(payout.aiScore * 100).toFixed(0)}%
                            </span>
                            <span className="text-muted-foreground">Votes: {payout.votes} VIBE</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleReject(payout.id)}>
                            <XCircle className="mr-2 h-4 w-4" />
                            Reject
                          </Button>
                          <Button size="sm" onClick={() => handleApprove(payout.id)}>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Approve
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 text-center text-muted-foreground">No pending payouts</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="flagged" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Flagged Submissions</CardTitle>
                <CardDescription>
                  Submissions that require manual review due to low AI scores or reported issues.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {mockFlaggedSubmissions.length > 0 ? (
                  <div className="space-y-4">
                    {mockFlaggedSubmissions.map((item) => (
                      <div key={item.id} className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
                        <div className="mb-2 flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-destructive" />
                          <span className="font-medium">{item.tileTitle}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {item.projectTitle} • <span className="font-mono">{item.contributor}</span>
                        </p>
                        <p className="mt-2 text-sm text-destructive">{item.reason}</p>
                        <div className="mt-3 flex items-center gap-2">
                          <Button size="sm" variant="outline">
                            <ExternalLink className="mr-2 h-3 w-3" />
                            Review
                          </Button>
                          <Button size="sm" variant="destructive">
                            Dismiss
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 text-center text-muted-foreground">No flagged submissions</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Platform Settings</CardTitle>
                <CardDescription>Configure AI verification thresholds and payout rules.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid max-w-md gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">AI Verification Threshold (%)</label>
                    <Input
                      type="number"
                      value={aiThreshold}
                      onChange={(e) => setAiThreshold(e.target.value)}
                      min="0"
                      max="100"
                    />
                    <p className="text-xs text-muted-foreground">
                      Submissions with AI score below this require manual approval
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Minimum Vote Threshold (VIBE)</label>
                    <Input type="number" defaultValue="100" />
                    <p className="text-xs text-muted-foreground">Minimum staked votes for auto-approval</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Platform Fee (%)</label>
                    <Input type="number" defaultValue="2.5" step="0.1" />
                    <p className="text-xs text-muted-foreground">Fee deducted from each payout</p>
                  </div>
                </div>

                <Button>Save Settings</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
