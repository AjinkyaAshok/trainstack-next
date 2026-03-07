'use client'

import Link from 'next/link'
import { Activity, User } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { signOut } from 'firebase/auth'
import { auth } from '@/lib/firebase'

export function Header() {
  const { user, firebaseUser, isAuthLoading } = useAuth()

  const handleSignOut = async () => {
    try {
      await signOut(auth)
    } catch (error) {
      console.error('Sign out error:', error)
    }
  }

  // Get display name from Firebase user or extract from email
  const getUserDisplayName = () => {
    if (firebaseUser?.displayName) return firebaseUser.displayName
    if (user?.email) return user.email.split('@')[0]
    return 'User'
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50 glass">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Activity className="h-6 w-6 text-accent" />
          <span className="text-lg font-semibold">TrainStack</span>
        </Link>

        {/* Auth Button */}
        <div className="flex items-center gap-3">
          {isAuthLoading ? (
            <div className="h-9 w-20 animate-pulse rounded-lg bg-border" />
          ) : user ? (
            <>
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">{getUserDisplayName()}</span>
              </div>
              <button
                onClick={handleSignOut}
                className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-smooth hover:border-text-secondary hover:text-text-primary"
              >
                Sign Out
              </button>
            </>
          ) : (
            <Link
              href="/join"
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg-primary transition-smooth hover:bg-accent-hover"
            >
              Get Started
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
