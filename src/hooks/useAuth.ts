'use client'

import { useEffect, useState } from 'react'
import { onAuthStateChanged, User } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { useAppStore } from '@/stores/useAppStore'

export function useAuth() {
  const { user, isAuthLoading, setUser, setAuthLoading } = useAppStore()
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
        })
        setFirebaseUser(firebaseUser)
      } else {
        setUser(null)
        setFirebaseUser(null)
      }
      setAuthLoading(false)
    })

    return () => unsubscribe()
  }, [setUser, setAuthLoading])

  return { user, firebaseUser, isAuthLoading }
}
