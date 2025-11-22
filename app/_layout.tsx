import { getSessionToken } from '@/lib/session'
import { Stack, useRouter, useSegments } from 'expo-router'
import { useEffect, useState } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false)
  const router = useRouter()
  const segments = useSegments()

  useEffect(() => {
    const checkAuth = async () => {
      const token = await getSessionToken()
      const currentRoute = segments[0]

      const publicRoutes = ['login', '_sitemap', 'index']
      const isPublicRoute = publicRoutes.includes(currentRoute as string) || !currentRoute

      if (!token && !isPublicRoute) {
        router.replace('/login')
      } else if (token && currentRoute === 'login') {
        router.replace('/dashboard')
      }
      
      setIsReady(true)
    }

    checkAuth()
  }, [segments, router])

  if (!isReady) {
    return null
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }} />
    </GestureHandlerRootView>
  )
}