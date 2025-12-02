"use client"

import { useAccount, useWriteContract, useReadContract } from "wagmi"
import { CONTRACTS, VIBE_ESCROW_ABI, VIBE_COIN_ABI } from "@/lib/contracts"
import { parseEther, keccak256, toHex } from "viem"

export function useVibeForgeContracts() {
  const { address } = useAccount()
  const { writeContract, isPending, isSuccess, error } = useWriteContract()

  // Read VibeCoin balance
  const { data: balance } = useReadContract({
    address: CONTRACTS.vibeCoin,
    abi: VIBE_COIN_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
  })

  // Create project on-chain
  const createProjectOnChain = async (projectId: string, totalReward: number, deadline: Date) => {
    const projectIdHash = keccak256(toHex(projectId))

    // First approve escrow to spend tokens
    await writeContract({
      address: CONTRACTS.vibeCoin,
      abi: VIBE_COIN_ABI,
      functionName: "approve",
      args: [CONTRACTS.vibeEscrow, parseEther(totalReward.toString())],
    })

    // Create project
    await writeContract({
      address: CONTRACTS.vibeEscrow,
      abi: VIBE_ESCROW_ABI,
      functionName: "createProject",
      args: [
        projectIdHash,
        CONTRACTS.vibeCoin,
        parseEther(totalReward.toString()),
        BigInt(Math.floor(deadline.getTime() / 1000)),
      ],
    })
  }

  // Vote on submission
  const voteOnChain = async (submissionId: string, amount: number) => {
    const submissionIdHash = keccak256(toHex(submissionId))

    await writeContract({
      address: CONTRACTS.vibeCoin,
      abi: VIBE_COIN_ABI,
      functionName: "approve",
      args: [CONTRACTS.vibeEscrow, parseEther(amount.toString())],
    })

    await writeContract({
      address: CONTRACTS.vibeEscrow,
      abi: VIBE_ESCROW_ABI,
      functionName: "vote",
      args: [submissionIdHash, CONTRACTS.vibeCoin, parseEther(amount.toString())],
    })
  }

  // Approve payout
  const approvePayoutOnChain = async (submissionId: string) => {
    const submissionIdHash = keccak256(toHex(submissionId))

    await writeContract({
      address: CONTRACTS.vibeEscrow,
      abi: VIBE_ESCROW_ABI,
      functionName: "approvePayout",
      args: [submissionIdHash],
    })
  }

  return {
    balance,
    createProjectOnChain,
    voteOnChain,
    approvePayoutOnChain,
    isPending,
    isSuccess,
    error,
  }
}
