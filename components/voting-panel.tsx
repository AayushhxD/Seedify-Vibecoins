"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/lib/auth-context"
import { ThumbsUp, Coins, Loader2, CheckCircle } from "lucide-react"
import type { TileSubmission } from "@/lib/types"

interface VotingPanelProps {
  submission: TileSubmission
  totalVotes: number
  currency: string
  onVote?: (amount: number) => void
}

export function VotingPanel({ submission, totalVotes, currency, onVote }: VotingPanelProps) {
  const { user } = useAuth()
  const [stakeAmount, setStakeAmount] = useState("10")
  const [isVoting, setIsVoting] = useState(false)
  const [hasVoted, setHasVoted] = useState(false)

  const handleVote = async () => {
    if (!user || !stakeAmount) return

    setIsVoting(true)

    try {
      const response = await fetch("/api/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissionId: submission.id,
          voterId: user.id,
          voterAddress: user.walletAddress,
          amount: Number.parseFloat(stakeAmount),
        }),
      })

      if (response.ok) {
        setHasVoted(true)
        onVote?.(Number.parseFloat(stakeAmount))
      }
    } catch (error) {
      console.error("Vote failed:", error)
    } finally {
      setIsVoting(false)
    }
  }

  return (
    <Card className="border-border bg-secondary/30">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Community Vote</CardTitle>
          {submission.aiScore !== null && (
            <Badge
              className={
                submission.aiScore >= 0.85 ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
              }
            >
              AI: {(submission.aiScore * 100).toFixed(0)}%
            </Badge>
          )}
        </div>
        <CardDescription className="text-xs">Stake {currency} to vote for this submission</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Vote progress */}
        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Total Votes</span>
            <span className="font-medium">
              {totalVotes + submission.votes} {currency}
            </span>
          </div>
          <Progress value={Math.min(((totalVotes + submission.votes) / 100) * 100, 100)} className="h-2" />
        </div>

        {/* Voting input */}
        {!hasVoted ? (
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Coins className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="number"
                placeholder="Amount"
                value={stakeAmount}
                onChange={(e) => setStakeAmount(e.target.value)}
                className="pl-10"
                min="1"
              />
            </div>
            <Button onClick={handleVote} disabled={!user || isVoting || !stakeAmount} size="sm">
              {isVoting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <ThumbsUp className="mr-2 h-4 w-4" />
                  Vote
                </>
              )}
            </Button>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 rounded-lg bg-green-500/10 py-2 text-sm text-green-400">
            <CheckCircle className="h-4 w-4" />
            Vote recorded!
          </div>
        )}

        {!user && <p className="text-center text-xs text-muted-foreground">Sign in to vote on submissions</p>}
      </CardContent>
    </Card>
  )
}
