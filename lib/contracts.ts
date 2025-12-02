import type { Address } from "viem"

// Contract addresses (update after deployment)
export const CONTRACTS = {
  vibeEscrow: "0x0000000000000000000000000000000000000000" as Address,
  vibeCoin: "0x0000000000000000000000000000000000000000" as Address,
}

// ABIs (simplified for frontend interaction)
export const VIBE_ESCROW_ABI = [
  {
    name: "createProject",
    type: "function",
    inputs: [
      { name: "projectId", type: "bytes32" },
      { name: "rewardToken", type: "address" },
      { name: "totalReward", type: "uint256" },
      { name: "deadline", type: "uint256" },
    ],
    outputs: [],
  },
  {
    name: "createTile",
    type: "function",
    inputs: [
      { name: "tileId", type: "bytes32" },
      { name: "projectId", type: "bytes32" },
      { name: "reward", type: "uint256" },
    ],
    outputs: [],
  },
  {
    name: "vote",
    type: "function",
    inputs: [
      { name: "submissionId", type: "bytes32" },
      { name: "rewardToken", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [],
  },
  {
    name: "approvePayout",
    type: "function",
    inputs: [{ name: "submissionId", type: "bytes32" }],
    outputs: [],
  },
  {
    name: "projects",
    type: "function",
    inputs: [{ name: "projectId", type: "bytes32" }],
    outputs: [
      { name: "creator", type: "address" },
      { name: "rewardToken", type: "address" },
      { name: "totalReward", type: "uint256" },
      { name: "remainingReward", type: "uint256" },
      { name: "deadline", type: "uint256" },
      { name: "active", type: "bool" },
    ],
  },
] as const

export const VIBE_COIN_ABI = [
  {
    name: "approve",
    type: "function",
    inputs: [
      { name: "spender", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [{ name: "", type: "bool" }],
  },
  {
    name: "balanceOf",
    type: "function",
    inputs: [{ name: "account", type: "address" }],
    outputs: [{ name: "", type: "uint256" }],
  },
  {
    name: "transfer",
    type: "function",
    inputs: [
      { name: "to", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [{ name: "", type: "bool" }],
  },
] as const
