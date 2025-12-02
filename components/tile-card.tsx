"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Coins, Code, Palette, FileText, Box, FileCode } from "lucide-react"
import type { Tile } from "@/lib/types"

interface TileCardProps {
  tile: Tile
  currency: string
  onSubmit?: () => void
  canSubmit?: boolean
}

const typeIcons = {
  ui: Code,
  art: Palette,
  content: FileText,
  code: FileCode,
  contract: Box,
}

const typeColors = {
  ui: "bg-blue-500/20 text-blue-400",
  art: "bg-pink-500/20 text-pink-400",
  content: "bg-green-500/20 text-green-400",
  code: "bg-orange-500/20 text-orange-400",
  contract: "bg-purple-500/20 text-purple-400",
}

const statusBadge = {
  open: { color: "bg-accent/20 text-accent", label: "Open" },
  submitted: { color: "bg-yellow-500/20 text-yellow-400", label: "Submitted" },
  reviewing: { color: "bg-primary/20 text-primary", label: "Reviewing" },
  accepted: { color: "bg-green-500/20 text-green-400", label: "Accepted" },
  rejected: { color: "bg-destructive/20 text-destructive", label: "Rejected" },
}

export function TileCard({ tile, currency, onSubmit, canSubmit }: TileCardProps) {
  const Icon = typeIcons[tile.type]
  const daysLeft = Math.ceil((tile.deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24))

  return (
    <Card className="border-border bg-card transition-colors hover:bg-secondary/30">
      <CardHeader className="pb-3">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge className={typeColors[tile.type]}>
              <Icon className="mr-1 h-3 w-3" />
              {tile.type}
            </Badge>
          </div>
          <Badge className={statusBadge[tile.status].color}>{statusBadge[tile.status].label}</Badge>
        </div>
        <CardTitle className="line-clamp-1 text-lg">{tile.title}</CardTitle>
        <CardDescription className="line-clamp-2">{tile.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Coins className="h-4 w-4" />
            <span className="font-medium text-foreground">
              {tile.reward} {currency}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{daysLeft}d left</span>
          </div>
        </div>

        {tile.status === "open" && onSubmit && (
          <Button className="mt-4 w-full" size="sm" onClick={onSubmit} disabled={!canSubmit}>
            {canSubmit ? "Submit Contribution" : "Sign in to Submit"}
          </Button>
        )}

        {tile.submissions.length > 0 && (
          <p className="mt-3 text-xs text-muted-foreground">
            {tile.submissions.length} submission{tile.submissions.length > 1 ? "s" : ""}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
