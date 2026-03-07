'use client'

import { useEffect, useRef } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'
import { useAppStore } from '@/stores/useAppStore'

export function WorkoutTimer() {
  const { timerSeconds, isTimerRunning, setTimerSeconds, setIsTimerRunning } = useAppStore()
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isTimerRunning) {
      intervalRef.current = setInterval(() => {
        setTimerSeconds(timerSeconds + 1)
      }, 1000)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isTimerRunning, timerSeconds, setTimerSeconds])

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleToggle = () => {
    setIsTimerRunning(!isTimerRunning)
  }

  const handleReset = () => {
    setIsTimerRunning(false)
    setTimerSeconds(0)
  }

  return (
    <section className="py-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-xl border border-border bg-bg-secondary p-6">
          <h2 className="mb-4 text-center text-xl font-semibold">Workout Timer</h2>
          
          <div className="text-center">
            <p className={`font-mono text-5xl font-bold tracking-wider ${isTimerRunning ? 'text-accent' : ''}`}>
              {formatTime(timerSeconds)}
            </p>
            
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                onClick={handleToggle}
                className={`flex h-14 w-14 items-center justify-center rounded-full transition-smooth ${
                  isTimerRunning 
                    ? 'bg-accent/20 text-accent hover:bg-accent/30' 
                    : 'bg-accent text-bg-primary hover:bg-accent-hover'
                }`}
              >
                {isTimerRunning ? (
                  <Pause className="h-6 w-6" />
                ) : (
                  <Play className="ml-1 h-6 w-6" />
                )}
              </button>
              
              <button
                onClick={handleReset}
                className="flex h-14 w-14 items-center justify-center rounded-full border border-border text-text-secondary transition-smooth hover:border-text-secondary hover:text-text-primary"
              >
                <RotateCcw className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
