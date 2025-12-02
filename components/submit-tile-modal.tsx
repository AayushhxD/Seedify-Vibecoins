"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { useProjects } from "@/lib/projects-context"
import { Loader2, Upload, Coins, Clock, Sparkles } from "lucide-react"
import type { Tile } from "@/lib/types"

interface SubmitTileModalProps {
  tile: Tile
  currency: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SubmitTileModal({ tile, currency, open, onOpenChange }: SubmitTileModalProps) {
  const { user } = useAuth()
  const { submitToTile, updateSubmissionScore } = useProjects()

  const [content, setContent] = useState("")
  const [fileUrl, setFileUrl] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [verificationResult, setVerificationResult] = useState<{ score: number; report: string } | null>(null)

  const daysLeft = Math.ceil((tile.deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24))

  const handleSubmit = async () => {
    if (!user || !content) return

    setIsSubmitting(true)

    try {
      const submission = submitToTile({
        tileId: tile.id,
        contributorId: user.id,
        contributorAddress: user.walletAddress,
        content,
        fileUrl: fileUrl || undefined,
      })

      setSubmitted(true)

      // Simulate AI verification
      setIsVerifying(true)
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const score = Math.random() * 0.3 + 0.7 // Random score between 0.7 and 1.0
      const report =
        score >= 0.85
          ? "Submission meets quality standards. Code structure is clean, follows best practices, and matches the tile requirements."
          : "Submission needs improvement. Consider refining the implementation to better match the specifications."

      updateSubmissionScore(submission.id, score, report)
      setVerificationResult({ score, report })
      setIsVerifying(false)
    } catch (error) {
      console.error("Failed to submit:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    onOpenChange(false)
    // Reset state after modal closes
    setTimeout(() => {
      setContent("")
      setFileUrl("")
      setSubmitted(false)
      setVerificationResult(null)
    }, 300)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{submitted ? "Submission Complete" : `Submit to: ${tile.title}`}</DialogTitle>
          <DialogDescription>
            {submitted
              ? "Your contribution has been submitted and is being verified by the AI Forge."
              : "Upload your contribution for AI verification and community review."}
          </DialogDescription>
        </DialogHeader>

        {!submitted ? (
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5">
                <Coins className="h-4 w-4 text-primary" />
                <span className="font-medium">
                  {tile.reward} {currency}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{daysLeft} days left</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Submission Content</Label>
              <Textarea
                id="content"
                placeholder="Paste your code, content, or description here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={6}
                className="font-mono text-sm"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fileUrl">File URL (optional)</Label>
              <div className="flex gap-2">
                <Input
                  id="fileUrl"
                  placeholder="https://github.com/... or IPFS link"
                  value={fileUrl}
                  onChange={(e) => setFileUrl(e.target.value)}
                />
                <Button type="button" variant="outline" size="icon">
                  <Upload className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Link to your code repository, design files, or IPFS storage
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button onClick={handleSubmit} disabled={isSubmitting || !content}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit for Verification
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {isVerifying ? (
              <div className="flex flex-col items-center justify-center py-8">
                <div className="relative">
                  <Sparkles className="h-12 w-12 animate-pulse text-primary" />
                </div>
                <p className="mt-4 text-sm text-muted-foreground">AI Forge is analyzing your submission...</p>
              </div>
            ) : (
              verificationResult && (
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <Badge
                      className={
                        verificationResult.score >= 0.85
                          ? "bg-green-500/20 text-green-400"
                          : "bg-yellow-500/20 text-yellow-400"
                      }
                    >
                      AI Score: {(verificationResult.score * 100).toFixed(0)}%
                    </Badge>
                    {verificationResult.score >= 0.85 && <Badge className="bg-primary/20 text-primary">Verified</Badge>}
                  </div>

                  <div className="rounded-lg border border-border bg-secondary/30 p-4">
                    <h4 className="mb-2 text-sm font-medium">AI Verification Report</h4>
                    <p className="text-sm text-muted-foreground">{verificationResult.report}</p>
                  </div>

                  <p className="text-center text-sm text-muted-foreground">
                    Your submission will now be reviewed by the community through voting.
                  </p>

                  <div className="flex justify-center pt-2">
                    <Button onClick={handleClose}>Done</Button>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
