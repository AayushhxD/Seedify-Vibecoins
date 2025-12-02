import { NextResponse } from "next/server"

// In-memory vote storage (replace with database in production)
const votes: Map<string, { submissionId: string; voterId: string; amount: number }[]> = new Map()

export async function POST(request: Request) {
  try {
    const { submissionId, voterId, voterAddress, amount } = await request.json()

    if (!submissionId || !voterId || amount <= 0) {
      return NextResponse.json({ error: "Invalid vote parameters" }, { status: 400 })
    }

    // Check if user already voted
    const submissionVotes = votes.get(submissionId) || []
    const existingVote = submissionVotes.find((v) => v.voterId === voterId)

    if (existingVote) {
      return NextResponse.json({ error: "Already voted on this submission" }, { status: 400 })
    }

    // Record vote
    const vote = {
      submissionId,
      voterId,
      voterAddress,
      amount,
      timestamp: new Date().toISOString(),
    }

    submissionVotes.push(vote)
    votes.set(submissionId, submissionVotes)

    // Calculate total votes
    const totalVotes = submissionVotes.reduce((sum, v) => sum + v.amount, 0)

    return NextResponse.json({
      success: true,
      vote,
      totalVotes,
    })
  } catch (error) {
    console.error("[Vote Error]", error)
    return NextResponse.json({ error: "Vote failed" }, { status: 500 })
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const submissionId = searchParams.get("submissionId")

  if (!submissionId) {
    return NextResponse.json({ error: "Submission ID required" }, { status: 400 })
  }

  const submissionVotes = votes.get(submissionId) || []
  const totalVotes = submissionVotes.reduce((sum, v) => sum + v.amount, 0)

  return NextResponse.json({
    submissionId,
    totalVotes,
    voteCount: submissionVotes.length,
  })
}
