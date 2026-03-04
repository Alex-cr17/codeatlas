'use client'

import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAppStore } from '@/store/appStore'

interface AppInitializerProps {
  children: React.ReactNode
}

export function AppInitializer({ children }: AppInitializerProps) {
  const { setCurrentUser } = useAppStore()

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data: { user } }) => {

      if (user) {
        setCurrentUser({
          id: user.id,
          email: user.email || '',
          displayName: user.user_metadata?.full_name || user.email || '',
        })
      }
    })
  }, [setCurrentUser])

  return <>{children}</>
}