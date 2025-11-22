import * as SecureStore from 'expo-secure-store'
import { TOKEN_STORAGE_KEY } from "@/lib/constants"

export const setSessionToken = async (token: string) => {
  try {
    await SecureStore.setItemAsync(TOKEN_STORAGE_KEY, token)
  } catch (error) {
    console.error('Error setting session token:', error)
  }
}

export const clearSessionToken = async () => {
  try {
    await SecureStore.deleteItemAsync(TOKEN_STORAGE_KEY)
  } catch (error) {
    console.error('Error clearing session token:', error)
  }
}

export const getSessionToken = async () => {
  try {
    const token = await SecureStore.getItemAsync(TOKEN_STORAGE_KEY)
    return token
  } catch (error) {
    console.error('Error getting session token:', error)
    return null
  }
}