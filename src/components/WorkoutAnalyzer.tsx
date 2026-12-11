'use client'

import { useState } from 'react'
import { Sparkles, Loader2 } from 'lucide-react'
import { useAnalyzeWorkout } from '@/hooks/useAnalyzeWorkout'
import { useAppStore } from '@/stores/useAppStore'

export function WorkoutAnalyzer() {
  const [localWorkout, setLocalWorkout] = useState('')
  const user = useAppStore((state) => state.user)
  const [historyUser, setHistoryUser] = useState<typeof user>(null)
  const useHistory = Boolean(user && historyUser === user)
  const { analysisResult, setAnalysisResult } = useAppStore()
  const { ask: analyzeWorkout, isPending, isError, error } = useAnalyzeWorkout()

  const handleAnalyze = () => {
    if (!localWorkout.trim()) return
    analyzeWorkout(localWorkout, useHistory)
  }

  const handleClear = () => {
    setLocalWorkout('')
    setAnalysisResult(null)
  }

  return (
    <section className="py-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-xl border border-border bg-bg-secondary p-6">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            <h2 className="text-xl font-semibold">AI Workout Assistant</h2>
            <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs text-accent">
              Beta
            </span>
          </div>

          <p className="mb-4 text-sm text-text-secondary">
            Paste your workout routine for AI-powered analysis, or ask any fitness-related question.
          </p>

          <textarea
            value={localWorkout}
            onChange={(e) => setLocalWorkout(e.target.value)}
            placeholder="Examples:
• Analyze my workout: Bench Press 4x8, Squats 3x10...
• What was my last leg workout?
• How can I improve my deadlift form?
• What's a good workout split for building muscle?
• How many rest days should I take per week?"
            className="min-h-[150px] w-full resize-none rounded-lg border border-border bg-bg-primary p-3 text-sm focus:border-accent focus:outline-none"
            disabled={isPending}
          />

          {user && (
            <label className="mt-3 flex items-center gap-2 text-sm text-text-secondary">
              <input
                type="checkbox"
                checked={useHistory}
                disabled={isPending}
                onChange={(event) => setHistoryUser(event.target.checked ? user : null)}
              />
              Share workouts saved in this browser with the assistant
            </label>
          )}

          <div className="mt-4 flex gap-3">
            <button
              onClick={handleAnalyze}
              disabled={isPending || !localWorkout.trim()}
              className="flex items-center gap-2 rounded-lg bg-accent px-6 py-2 font-medium text-bg-primary transition-smooth hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Thinking...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Ask AI
                </>
              )}
            </button>

            {(localWorkout || analysisResult) && (
              <button
                onClick={handleClear}
                disabled={isPending}
                className="rounded-lg border border-border px-4 py-2 text-sm text-text-secondary transition-smooth hover:border-text-secondary hover:text-text-primary"
              >
                Clear
              </button>
            )}
          </div>

          {isError && (
            <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
              <p className="font-medium">Something went wrong</p>
              <p className="mt-1 text-red-400/80">{error?.message || 'Please try again later.'}</p>
            </div>
          )}

          {analysisResult && (
            <div className="mt-6 rounded-lg border border-accent/30 bg-accent/5 p-4">
              <h4 className="mb-3 flex items-center gap-2 font-semibold">
                <Sparkles className="h-4 w-4 text-accent" />
                AI Response
              </h4>
              <div className="space-y-2 text-sm text-text-secondary">
                {analysisResult.split('\n').map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
