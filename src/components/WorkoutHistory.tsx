'use client'

import { Calendar, Clock, Dumbbell } from 'lucide-react'
import { useAppStore } from '@/stores/useAppStore'

export function WorkoutHistory() {
  const user = useAppStore((state) => state.user)
  const workoutsByUser = useAppStore((state) => state.workoutsByUser)
  const workouts = user ? (workoutsByUser[user.uid] || []) : []

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    if (mins < 60) return `${mins}m`
    const hrs = Math.floor(mins / 60)
    const remainingMins = mins % 60
    return `${hrs}h ${remainingMins}m`
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return 'Today'
    }
    if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday'
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  if (workouts.length === 0) {
    return (
      <section className="py-8">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-xl border border-border bg-bg-secondary p-6 text-center">
            <Dumbbell className="mx-auto h-12 w-12 text-text-secondary" />
            <h2 className="mt-4 text-xl font-semibold">No Workouts Yet</h2>
            <p className="mt-2 text-sm text-text-secondary">
              Start tracking your exercises above to build your workout history
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-xl border border-border bg-bg-secondary p-6">
          <h2 className="mb-4 text-xl font-semibold">Recent Workouts</h2>
          
          <div className="space-y-3">
            {workouts.slice(0, 10).map((workout) => (
              <div
                key={workout.id}
                className="rounded-lg border border-border bg-bg-primary p-4 transition-smooth hover:border-text-secondary/30"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium">{workout.name}</h3>
                    <div className="mt-2 flex flex-wrap gap-4 text-sm text-text-secondary">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {formatDate(workout.completedAt)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {formatDuration(workout.duration)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Dumbbell className="h-4 w-4" />
                        {workout.exercises.length} exercises
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-3 flex flex-wrap gap-2">
                  {workout.exercises.slice(0, 4).map((exercise) => (
                    <span
                      key={exercise.id}
                      className="rounded-full bg-bg-tertiary px-2 py-1 text-xs text-text-secondary"
                    >
                      {exercise.name}
                    </span>
                  ))}
                  {workout.exercises.length > 4 && (
                    <span className="rounded-full bg-bg-tertiary px-2 py-1 text-xs text-text-secondary">
                      +{workout.exercises.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
