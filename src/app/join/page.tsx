'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { Activity, Loader2, ArrowLeft, CheckCircle } from 'lucide-react'

export default function Join() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [mode, setMode] = useState<'signin' | 'register' | 'reset'>('signin')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setSuccess(null)

    try {
      if (mode === 'signin') {
        await signInWithEmailAndPassword(auth, email, password)
        router.push('/')
      } else if (mode === 'register') {
        await createUserWithEmailAndPassword(auth, email, password)
        router.push('/')
      } else if (mode === 'reset') {
        await sendPasswordResetEmail(auth, email)
        setSuccess('Password reset email sent! Check your inbox.')
        setEmail('')
      }
    } catch (err: any) {
      const errorMessages: { [key: string]: string } = {
        'auth/user-not-found': 'No account found with this email',
        'auth/wrong-password': 'Incorrect password',
        'auth/email-already-in-use': 'Email already in use',
        'auth/weak-password': 'Password should be at least 6 characters',
        'auth/invalid-email': 'Invalid email address',
      }
      setError(errorMessages[err.code] || err.message || 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-bg-primary">
      <main className="flex flex-1 items-center justify-center px-4">
        <div className="w-full max-w-sm">
          {/* Back link */}
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-text-secondary transition-smooth hover:text-text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          {/* Logo */}
          <div className="mb-8 flex items-center gap-2">
            <Activity className="h-8 w-8 text-accent" />
            <span className="text-2xl font-bold">TrainStack</span>
          </div>

          {/* Title */}
          <h1 className="mb-2 text-2xl font-bold">
            {mode === 'signin' ? 'Welcome back' : mode === 'register' ? 'Create account' : 'Reset password'}
          </h1>
          <p className="mb-8 text-text-secondary">
            {mode === 'signin'
              ? 'Enter your credentials to access your account'
              : mode === 'register'
              ? 'Enter your details to get started'
              : 'Enter your email to receive a reset link'}
          </p>

          {error && (
            <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/10 p-3 text-sm text-accent">
              <CheckCircle className="h-4 w-4" />
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-text-secondary"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-border bg-bg-secondary px-4 py-3 text-sm focus:border-accent focus:outline-none"
                placeholder="name@example.com"
                required
                disabled={isLoading}
              />
            </div>

            {mode !== 'reset' && (
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-text-secondary"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-border bg-bg-secondary px-4 py-3 text-sm focus:border-accent focus:outline-none"
                  placeholder="••••••••"
                  required
                  disabled={isLoading}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-3 font-medium text-bg-primary transition-smooth hover:bg-accent-hover disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Please wait...
                </>
              ) : mode === 'signin' ? (
                'Sign In'
              ) : mode === 'register' ? (
                'Create Account'
              ) : (
                'Send Reset Link'
              )}
            </button>
          </form>

          {mode === 'signin' && (
            <button
              onClick={() => { setMode('reset'); setError(null); setSuccess(null); }}
              className="mt-4 w-full text-center text-sm text-text-secondary hover:text-accent"
            >
              Forgot your password?
            </button>
          )}

          <p className="mt-6 text-center text-sm text-text-secondary">
            {mode === 'signin' ? (
              <>
                Don&apos;t have an account?{' '}
                <button
                  onClick={() => { setMode('register'); setError(null); setSuccess(null); }}
                  className="text-accent hover:underline"
                >
                  Sign up
                </button>
              </>
            ) : mode === 'register' ? (
              <>
                Already have an account?{' '}
                <button
                  onClick={() => { setMode('signin'); setError(null); setSuccess(null); }}
                  className="text-accent hover:underline"
                >
                  Sign in
                </button>
              </>
            ) : (
              <>
                Remember your password?{' '}
                <button
                  onClick={() => { setMode('signin'); setError(null); setSuccess(null); }}
                  className="text-accent hover:underline"
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>
      </main>
    </div>
  )
}
