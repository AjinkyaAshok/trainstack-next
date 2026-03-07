'use client'

import { useAppStore } from '@/stores/useAppStore'
import { Dumbbell, Clock, Flame, TrendingUp } from 'lucide-react'

export function HeroSection() {
  const user = useAppStore((state) => state.user)
  const workoutsByUser = useAppStore((state) => state.workoutsByUser)
  const workouts = user ? (workoutsByUser[user.uid] || []) : []
  
  const totalWorkouts = workouts.length
  const totalMinutes = Math.round(workouts.reduce((acc, w) => acc + w.duration, 0) / 60)
  const totalExercises = workouts.reduce((acc, w) => acc + w.exercises.length, 0)
  
  const stats = [
    { icon: Dumbbell, label: 'Workouts', value: totalWorkouts },
    { icon: Clock, label: 'Minutes', value: totalMinutes },
    { icon: Flame, label: 'Exercises', value: totalExercises },
    { icon: TrendingUp, label: 'Streak', value: calculateStreak(workouts) },
  ]

  return (
    <section className="pb-12 pt-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Your <span className="gradient-text">Fitness</span> Journey
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-lg text-text-secondary">
            Track your workouts, analyze your progress, and achieve your goals with a minimal interface.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-bg-secondary p-4 text-center card-hover"
            >
              <stat.icon className="mx-auto h-6 w-6 text-accent" />
              <p className="mt-2 text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-text-secondary">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function calculateStreak(workouts: { completedAt: string }[]): number {
  if (workouts.length === 0) return 0
  
  let streak = 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  const sortedDates = workouts
    .map(w => {
      const date = new Date(w.completedAt)
      date.setHours(0, 0, 0, 0)
      return date.getTime()
    })
    .filter((date, index, self) => self.indexOf(date) === index)
    .sort((a, b) => b - a)
  
  for (let i = 0; i < sortedDates.length; i++) {
    const expectedDate = new Date(today)
    expectedDate.setDate(expectedDate.getDate() - i)
    expectedDate.setHours(0, 0, 0, 0)
    
    if (sortedDates[i] === expectedDate.getTime()) {
      streak++
    } else {
      break
    }
  }
  
  return streak
}
