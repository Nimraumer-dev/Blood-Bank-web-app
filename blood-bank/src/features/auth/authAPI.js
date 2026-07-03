import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { ref, set } from 'firebase/database'
import { auth, rtdb } from '../../services/firebase'

export const loginWithEmail = async (email, password) => {
  const result = await signInWithEmailAndPassword(auth, email, password)
  return serializeUser(result.user)
}

export const registerWithEmail = async (email, password, displayName) => {
  const result = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(result.user, { displayName })
  await set(ref(rtdb, `users/${result.user.uid}`), {
    uid: result.user.uid,
    displayName,
    email,
    role: 'user',
    createdAt: Date.now(),
  })
  return serializeUser(result.user)
}

export const logoutUser = () => signOut(auth)

const serializeUser = (user) => ({
  uid: user.uid,
  email: user.email,
  displayName: user.displayName,
  photoURL: user.photoURL,
})
