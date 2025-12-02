export interface Project {
  id: string
  title: string
  description: string
  creatorId: string
  creatorAddress: string | null
  status: "draft" | "active" | "voting" | "completed" | "cancelled"
  totalReward: number
  currency: "VIBE" | "ETH"
  deadline: Date
  createdAt: Date
  tiles: Tile[]
  votes: number
  contributors: number
}

export interface Tile {
  id: string
  projectId: string
  title: string
  description: string
  type: "ui" | "art" | "content" | "code" | "contract"
  status: "open" | "submitted" | "reviewing" | "accepted" | "rejected"
  reward: number
  deadline: Date
  submissions: TileSubmission[]
}

export interface TileSubmission {
  id: string
  tileId: string
  contributorId: string
  contributorAddress: string | null
  content: string
  fileUrl?: string
  aiScore: number | null
  aiReport: string | null
  votes: number
  status: "pending" | "verified" | "accepted" | "rejected"
  createdAt: Date
}

export interface Vote {
  id: string
  submissionId: string
  voterId: string
  voterAddress: string
  stakedAmount: number
  createdAt: Date
}
