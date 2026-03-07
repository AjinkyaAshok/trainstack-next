import { useMutation } from '@tanstack/react-query'
import { useAppStore } from '@/stores/useAppStore'

interface AnalyzeWorkoutResponse {
  success: boolean
  analysis?: string
  error?: string
}

async function analyzeWorkout(workoutText: string): Promise<AnalyzeWorkoutResponse> {
  const response = await fetch('/api/analyze-workout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ workout: workoutText }),
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.error || 'Failed to analyze workout')
  }

  return response.json()
}

export function useAnalyzeWorkout() {
  const setAnalysisResult = useAppStore((state) => state.setAnalysisResult)

  return useMutation({
    mutationFn: analyzeWorkout,
    onSuccess: (data) => {
      if (data.success && data.analysis) {
        setAnalysisResult(data.analysis)
      }
    },
    onError: (error: Error) => {
      console.error('Workout analysis failed:', error.message)
      setAnalysisResult(null)
    },
  })
}
