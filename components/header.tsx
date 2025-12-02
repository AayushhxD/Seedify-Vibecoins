"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { useAccount, useConnect, useDisconnect } from "wagmi"
import { injected } from "wagmi/connectors"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Wallet, LogOut, User, LayoutDashboard, Plus } from "lucide-react"

export function Header() {
  const { user, signOut, connectWallet } = useAuth()
  const { address, isConnected } = useAccount()
  const { connect } = useConnect()
  const { disconnect } = useDisconnect()

  const handleConnectWallet = async () => {
    try {
      connect({ connector: injected() })
    } catch (error) {
      console.error("Failed to connect wallet:", error)
    }
  }

  // Sync wallet connection with auth
  if (address && !user?.walletAddress) {
    connectWallet(address)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="font-mono text-sm font-bold text-primary-foreground">VF</span>
            </div>
            <span className="text-lg font-semibold tracking-tight">VibeForge</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/explore" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Explore
            </Link>
            <Link
              href="/create-project"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Create
            </Link>
            <Link href="/docs" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Docs
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link href="/create-project">
                <Button size="sm" variant="outline" className="hidden sm:flex bg-transparent">
                  <Plus className="mr-2 h-4 w-4" />
                  New Project
                </Button>
              </Link>

              {!isConnected && (
                <Button size="sm" variant="outline" onClick={handleConnectWallet}>
                  <Wallet className="mr-2 h-4 w-4" />
                  Connect
                </Button>
              )}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="sm" variant="secondary" className="gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                      {user.displayName?.[0]?.toUpperCase() || "U"}
                    </div>
                    <span className="hidden sm:inline">{user.displayName || "User"}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="flex items-center">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="flex items-center">
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  {isConnected && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-xs text-muted-foreground">
                        {address?.slice(0, 6)}...{address?.slice(-4)}
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => {
                      disconnect()
                      signOut()
                    }}
                    className="text-destructive"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button size="sm" variant="ghost">
                  Sign In
                </Button>
              </Link>
              <Link href="/login">
                <Button size="sm">Get Started</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
