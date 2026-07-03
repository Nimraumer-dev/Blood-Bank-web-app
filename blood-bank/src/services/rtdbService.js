import { rtdb } from './firebase'
import { ref, push, get, set, update, remove, onValue } from 'firebase/database'

// Key functions to convert async/await to promises
const getSnapshot = (dbRef) => get(dbRef).then(snap => snap.val())

// --- Donors ---
export const addDonor = (data) => push(ref(rtdb, 'donors'), { ...data, createdAt: Date.now() })

export const getDonors = async () => {
  const snap = await get(ref(rtdb, 'donors'))
  if (!snap.val()) return []
  return Object.entries(snap.val()).map(([id, data]) => ({ id, ...data }))
}

export const updateDonor = (id, data) => update(ref(rtdb, `donors/${id}`), data)

export const deleteDonor = (id) => remove(ref(rtdb, `donors/${id}`))

// --- Requests ---
export const addRequest = (data) =>
  push(ref(rtdb, 'requests'), { ...data, createdAt: Date.now() })

export const getRequests = async () => {
  const snap = await get(ref(rtdb, 'requests'))
  if (!snap.val()) return []
  return Object.entries(snap.val()).map(([id, data]) => ({ id, ...data }))
}

export const updateRequest = (id, data) => update(ref(rtdb, `requests/${id}`), data)

export const deleteRequest = (id) => remove(ref(rtdb, `requests/${id}`))

// --- Users ---
export const getUsers = async () => {
  const snap = await get(ref(rtdb, 'users'))
  if (!snap.val()) return []
  return Object.entries(snap.val()).map(([id, data]) => ({ id, ...data }))
}

export const updateUserRole = (id, role) => update(ref(rtdb, `users/${id}`), { role })