import { useAuth } from '@clerk/expo'
import { Redirect, Stack } from 'expo-router'

export default function AuthRoutesLayout() {
  const { isSignedIn, isLoaded, userId } = useAuth()

  console.log(userId);

  if (!isLoaded) {
    return null
  }

  if (isSignedIn) {
    return <Redirect href={"/(tabs)/home"} />
  }

  return <Stack screenOptions={{headerShown: false}} />
}