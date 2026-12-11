import { useMutation } from '@tanstack/react-query'
import { useAppStore } from '@/stores/useAppStore'

interface AnalyzeWorkoutResponse {
  success: boolean
  analysis?: string
  error?: string
}

function getRequest(workoutText: string, useHistory: boolean) {
  const state = useAppStore.getState()
  const history = useHistory ? state.getUserWorkouts().map(
    ({ name, completedAt, exercises }) => ({
      name,
      completedAt,
      exercises: exercises.map(({ name, sets, reps, weight }) => ({ name, sets, reps, weight })),
    })
  ) : undefined
  return { workoutText, history, user: state.user }
}

async function analyzeWorkout({ workoutText, history }: ReturnType<typeof getRequest>): Promise<AnalyzeWorkoutResponse> {
  const response = await fetch('/api/analyze-workout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ workout: workoutText, history }),
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.error || 'Failed to analyze workout')
  }

  return response.json()
}

export function useAnalyzeWorkout() {
  const setAnalysisResult = useAppStore((state) => state.setAnalysisResult)

  const mutation = useMutation({
    mutationFn: analyzeWorkout,
    onSuccess: (data, { user }) => {
      if (user !== useAppStore.getState().user) return
      if (data.success && data.analysis) {
        setAnalysisResult(data.analysis)
      }
    },
    onError: (error: Error, { user }) => {
      if (user !== useAppStore.getState().user) return
      console.error('Workout analysis failed:', error.message)
      setAnalysisResult(null)
    },
  })

  return {
    ...mutation,
    ask: (workoutText: string, useHistory: boolean) => mutation.mutate(getRequest(workoutText, useHistory)),
  }
}
