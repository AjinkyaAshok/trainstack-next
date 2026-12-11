import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  uid: string
  email: string | null
}

interface Workout {
  id: string
  name: string
  exercises: Exercise[]
  duration: number // in seconds
  completedAt: string
  userId: string // Associate workout with user
}

interface Exercise {
  id: string
  name: string
  sets: number
  reps: number
  weight?: number
  completed: boolean
}

// Store workouts by user ID
interface WorkoutsByUser {
  [userId: string]: Workout[]
}

interface AppState {
  // Auth state
  user: User | null
  isAuthLoading: boolean
  setUser: (user: User | null) => void
  setAuthLoading: (loading: boolean) => void
  
  // UI state
  isMobileMenuOpen: boolean
  toggleMobileMenu: () => void
  closeMobileMenu: () => void
  activeSection: string
  setActiveSection: (section: string) => void
  
  // Workout state (per user)
  workoutsByUser: WorkoutsByUser
  currentExercises: Exercise[]
  getUserWorkouts: () => Workout[]
  addWorkout: (workout: Omit<Workout, 'userId'>) => void
  addExercise: (exercise: Exercise) => void
  removeExercise: (id: string) => void
  toggleExercise: (id: string) => void
  clearCurrentExercises: () => void
  
  // Timer state
  timerSeconds: number
  isTimerRunning: boolean
  setTimerSeconds: (seconds: number) => void
  setIsTimerRunning: (running: boolean) => void
  
  // Workout Analyzer state
  workoutText: string
  setWorkoutText: (text: string) => void
  analysisResult: string | null
  setAnalysisResult: (result: string | null) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Auth state
      user: null,
      isAuthLoading: true,
      setUser: (user) => set((state) => ({
        user,
        analysisResult: user?.uid === state.user?.uid ? state.analysisResult : null,
      })),
      setAuthLoading: (loading) => set({ isAuthLoading: loading }),
      
      // UI state
      isMobileMenuOpen: false,
      toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
      closeMobileMenu: () => set({ isMobileMenuOpen: false }),
      activeSection: 'home',
      setActiveSection: (section) => set({ activeSection: section }),
      
      // Workout state (per user)
      workoutsByUser: {},
      currentExercises: [],
      getUserWorkouts: () => {
        const state = get()
        if (!state.user) return []
        return state.workoutsByUser[state.user.uid] || []
      },
      addWorkout: (workout) => set((state) => {
        if (!state.user) return state
        const userId = state.user.uid
        const userWorkouts = state.workoutsByUser[userId] || []
        const newWorkout = { ...workout, userId }
        return {
          workoutsByUser: {
            ...state.workoutsByUser,
            [userId]: [newWorkout, ...userWorkouts].slice(0, 50)
          }
        }
      }),
      addExercise: (exercise) => set((state) => ({ 
        currentExercises: [...state.currentExercises, exercise] 
      })),
      removeExercise: (id) => set((state) => ({ 
        currentExercises: state.currentExercises.filter(e => e.id !== id) 
      })),
      toggleExercise: (id) => set((state) => ({
        currentExercises: state.currentExercises.map(e => 
          e.id === id ? { ...e, completed: !e.completed } : e
        )
      })),
      clearCurrentExercises: () => set({ currentExercises: [] }),
      
      // Timer state
      timerSeconds: 0,
      isTimerRunning: false,
      setTimerSeconds: (seconds) => set({ timerSeconds: seconds }),
      setIsTimerRunning: (running) => set({ isTimerRunning: running }),
      
      // Workout Analyzer state
      workoutText: '',
      setWorkoutText: (text) => set({ workoutText: text }),
      analysisResult: null,
      setAnalysisResult: (result) => set({ analysisResult: result }),
    }),
    {
      name: 'trainstack-storage',
      partialize: (state) => ({ 
        workoutsByUser: state.workoutsByUser,
      }),
    }
  )
)
