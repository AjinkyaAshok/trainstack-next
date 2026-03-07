'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, X, Check, Save, LogIn } from 'lucide-react'
import { useAppStore } from '@/stores/useAppStore'
import { useAuth } from '@/hooks/useAuth'

export function WorkoutTracker() {
  const { currentExercises, addExercise, removeExercise, toggleExercise, clearCurrentExercises, addWorkout, timerSeconds } = useAppStore()
  const { user } = useAuth()
  const [showForm, setShowForm] = useState(false)
  const [workoutName, setWorkoutName] = useState('')
  const [exerciseName, setExerciseName] = useState('')
  const [sets, setSets] = useState('')
  const [reps, setReps] = useState('')
  const [weight, setWeight] = useState('')

  const handleAddExercise = () => {
    if (!exerciseName.trim() || !sets || !reps) return
    
    addExercise({
      id: Date.now().toString(),
      name: exerciseName.trim(),
      sets: parseInt(sets),
      reps: parseInt(reps),
      weight: weight ? parseFloat(weight) : undefined,
      completed: false,
    })
    
    setExerciseName('')
    setSets('')
    setReps('')
    setWeight('')
    setShowForm(false)
  }

  const handleSaveWorkout = () => {
    if (currentExercises.length === 0 || !user) return
    
    addWorkout({
      id: Date.now().toString(),
      name: workoutName.trim() || `Workout ${new Date().toLocaleDateString()}`,
      exercises: currentExercises,
      duration: timerSeconds,
      completedAt: new Date().toISOString(),
    })
    
    clearCurrentExercises()
    setWorkoutName('')
  }

  const completedCount = currentExercises.filter(e => e.completed).length

  return (
    <section className="py-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-xl border border-border bg-bg-secondary p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Workout Tracker</h2>
              <p className="mt-1 text-sm text-text-secondary">
                {currentExercises.length === 0 
                  ? 'Add exercises to start your workout' 
                  : `${completedCount}/${currentExercises.length} exercises completed`}
              </p>
            </div>
            {currentExercises.length > 0 && (
              user ? (
                <button
                  onClick={handleSaveWorkout}
                  className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg-primary transition-smooth hover:bg-accent-hover"
                >
                  <Save className="h-4 w-4" />
                  Save Workout
                </button>
              ) : (
                <Link
                  href="/join"
                  className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg-primary transition-smooth hover:bg-accent-hover"
                >
                  <LogIn className="h-4 w-4" />
                  Login to Save
                </Link>
              )
            )}
          </div>

          {/* Workout Name Input */}
          {currentExercises.length > 0 && user && (
            <input
              type="text"
              value={workoutName}
              onChange={(e) => setWorkoutName(e.target.value)}
              placeholder="Workout name (optional)"
              className="mb-4 w-full rounded-lg border border-border bg-bg-primary px-4 py-2 text-sm focus:border-accent focus:outline-none"
            />
          )}

          {/* Exercise List */}
          <div className="space-y-2">
            {currentExercises.map((exercise) => (
              <div
                key={exercise.id}
                className={`flex items-center justify-between rounded-lg border p-3 transition-smooth ${
                  exercise.completed 
                    ? 'border-accent/30 bg-accent/5' 
                    : 'border-border bg-bg-primary'
                }`}
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleExercise(exercise.id)}
                    className={`flex h-6 w-6 items-center justify-center rounded-full border transition-smooth ${
                      exercise.completed
                        ? 'border-accent bg-accent text-bg-primary'
                        : 'border-border hover:border-text-secondary'
                    }`}
                  >
                    {exercise.completed && <Check className="h-4 w-4" />}
                  </button>
                  <div>
                    <p className={`font-medium ${exercise.completed ? 'text-text-secondary line-through' : ''}`}>
                      {exercise.name}
                    </p>
                    <p className="text-sm text-text-secondary">
                      {exercise.sets} sets × {exercise.reps} reps
                      {exercise.weight && ` @ ${exercise.weight}kg`}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeExercise(exercise.id)}
                  className="text-text-secondary transition-smooth hover:text-red-500"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Login to save notice */}
          {currentExercises.length > 0 && !user && (
            <div className="mt-4 rounded-lg border border-accent/30 bg-accent/5 p-3 text-center text-sm text-text-secondary">
              <Link href="/join" className="text-accent hover:underline">
                Login or create an account
              </Link>{' '}
              to save your workouts and track progress
            </div>
          )}

          {/* Add Exercise Form */}
          {showForm ? (
            <div className="mt-4 rounded-lg border border-border bg-bg-primary p-4">
              <div className="grid gap-3 sm:grid-cols-4">
                <input
                  type="text"
                  value={exerciseName}
                  onChange={(e) => setExerciseName(e.target.value)}
                  placeholder="Exercise name"
                  className="rounded-lg border border-border bg-bg-secondary px-3 py-2 text-sm focus:border-accent focus:outline-none sm:col-span-2"
                />
                <input
                  type="number"
                  value={sets}
                  onChange={(e) => setSets(e.target.value)}
                  placeholder="Sets"
                  className="rounded-lg border border-border bg-bg-secondary px-3 py-2 text-sm focus:border-accent focus:outline-none"
                />
                <input
                  type="number"
                  value={reps}
                  onChange={(e) => setReps(e.target.value)}
                  placeholder="Reps"
                  className="rounded-lg border border-border bg-bg-secondary px-3 py-2 text-sm focus:border-accent focus:outline-none"
                />
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="Weight (kg, optional)"
                  className="flex-1 rounded-lg border border-border bg-bg-secondary px-3 py-2 text-sm focus:border-accent focus:outline-none"
                />
                <button
                  onClick={handleAddExercise}
                  disabled={!exerciseName.trim() || !sets || !reps}
                  className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg-primary transition-smooth hover:bg-accent-hover disabled:opacity-50"
                >
                  Add
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border border-border px-4 py-2 text-sm transition-smooth hover:bg-bg-primary"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border py-3 text-text-secondary transition-smooth hover:border-accent hover:text-accent"
            >
              <Plus className="h-4 w-4" />
              Add Exercise
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
