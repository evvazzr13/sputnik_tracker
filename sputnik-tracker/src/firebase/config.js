import { initializeApp, deleteApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const requiredConfigKeys = Object.entries(firebaseConfig)
  .filter(([, value]) => !value)
  .map(([key]) => key)

if (requiredConfigKeys.length > 0) {
  throw new Error(`Не заполнены переменные Firebase: ${requiredConfigKeys.join(', ')}`)
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)

// Creates an isolated Auth instance so an administrator can create another
// account without replacing their own active session in the browser.
export async function createUserWithoutSwitchingSession(email, password) {
  const isolatedApp = initializeApp(firebaseConfig, `user-creator-${Date.now()}`)
  try {
    const isolatedAuth = getAuth(isolatedApp)
    const { createUserWithEmailAndPassword } = await import('firebase/auth')
    const credential = await createUserWithEmailAndPassword(isolatedAuth, email, password)
    return credential
  } finally {
    await deleteApp(isolatedApp)
  }
}

export default app
