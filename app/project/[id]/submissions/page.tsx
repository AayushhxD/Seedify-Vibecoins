"use client"

import { use, useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/landing/footer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { VotingPanel } from "@/components/voting-panel"
import { useProjects } from "@/lib/projects-context"
import { ArrowLeft, ExternalLink, User, Calendar, Sparkles } from "lucide-react"
import type { TileSubmission } from "@/lib/types"

// Mock submissions for demo
const mockSubmissions: TileSubmission[] = [
  {
    id: "s1",
    tileId: "t1",
    contributorId: "u1",
    contributorAddress: "0xabc...123",
    content: `import React from 'react';
import { Card } from '@/components/ui/card';

export function PortfolioBalanceCard({ balance, change24h }) {
  return (
    <Card className="p-6">
      <h3 className="text-sm text-muted-foreground">Total Balance</h3>
      <p className="text-3xl font-bold">\${balance.toLocaleString()}</p>
      <span className={change24h >= 0 ? 'text-green-500' : 'text-red-500'}>
        {change24h >= 0 ? '+' : ''}{change24h}%
      </span>
    </Card>
  );
}`,
    aiScore: 0.92,
    aiReport:
      "Excellent implementation. Clean code structure, proper TypeScript types, and follows React best practices.",
    votes: 45,
    status: "verified",
    createdAt: new Date("2024-12-10"),
  },
  {
    id: "s2",
    tileId: "t1",
    contributorId: "u2",
    contributorAddress: "0xdef...456",
    content: `function BalanceDisplay({ total, percentChange }) {
  return (
    <div className="balance-card">
      <span>{total}</span>
      <span>{percentChange}%</span>
    </div>
  );
}`,
    aiScore: 0.71,
    aiReport: "Meets basic requirements but lacks TypeScript types and proper component structure.",
    votes: 12,
    status: "pending",
    createdAt: new Date("2024-12-11"),
  },
]

export default function SubmissionsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { getProject, getTilesForProject } = useProjects()
  const [votes, setVotes] = useState<Record<string, number>>({})

  const project = getProject(id)
  const tiles = getTilesForProject(id)

  if (!project) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="flex min-h-[80vh] items-center justify-center">
          <p className="text-muted-foreground">Project not found</p>
        </main>
      </div>
    )
  }

  const handleVote = (submissionId: string, amount: number) => {
    setVotes((prev) => ({
      ...prev,
      [submissionId]: (prev[submissionId] || 0) + amount,
    }))
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-5xl px-4 pt-24 pb-16 sm:px-6">
        <Link
          href={`/project/${id}`}
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Project
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold">Submissions for {project.title}</h1>
          <p className="mt-2 text-muted-foreground">Review and vote on community contributions</p>
        </div>

        <div className="space-y-6">
          {mockSubmissions.map((submission) => (
            <Card key={submission.id} className="border-border bg-card overflow-hidden">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-mono">{submission.contributorAddress}</CardTitle>
                      <CardDescription className="flex items-center gap-2 text-xs">
                        <Calendar className="h-3 w-3" />
                        {submission.createdAt.toLocaleDateString()}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {submission.aiScore !== null && (
                      <Badge
                        className={
                          submission.aiScore >= 0.85
                            ? "bg-green-500/20 text-green-400"
                            : "bg-yellow-500/20 text-yellow-400"
                        }
                      >
                        <Sparkles className="mr-1 h-3 w-3" />
                        AI Score: {(submission.aiScore * 100).toFixed(0)}%
                      </Badge>
                    )}
                    {submission.status === "verified" && <Badge className="bg-primary/20 text-primary">Verified</Badge>}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Code content */}
                <div className="overflow-x-auto rounded-lg bg-secondary/50 p-4">
                  <pre className="text-sm">
                    <code>{submission.content}</code>
                  </pre>
                </div>

                {/* AI Report */}
                {submission.aiReport && (
                  <div className="rounded-lg border border-border bg-background/50 p-4">
                    <h4 className="mb-2 flex items-center gap-2 text-sm font-medium">
                      <Sparkles className="h-4 w-4 text-primary" />
                      AI Verification Report
                    </h4>
                    <p className="text-sm text-muted-foreground">{submission.aiReport}</p>
                  </div>
                )}

                {/* File URL */}
                {submission.fileUrl && (
                  <a
                    href={submission.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <ExternalLink className="h-4 w-4" />
                    View Source
                  </a>
                )}

                {/* Voting Panel */}
                <VotingPanel
                  submission={submission}
                  totalVotes={votes[submission.id] || 0}
                  currency={project.currency}
                  onVote={(amount) => handleVote(submission.id, amount)}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
