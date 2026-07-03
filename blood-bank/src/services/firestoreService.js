import { db } from './firebase'
import {
  collection, addDoc, getDocs, updateDoc, deleteDoc,
  doc, serverTimestamp
} from 'firebase/firestore'

// --- Donors ---
export const addDonor = (data) =>
  addDoc(collection(db, 'donors'), { ...data, createdAt: serverTimestamp() })

export const getDonors = async () => {
  const snap = await getDocs(collection(db, 'donors'))
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export const updateDonor = (id, data) => updateDoc(doc(db, 'donors', id), data)
export const deleteDonor = (id) => deleteDoc(doc(db, 'donors', id))

// --- Requests ---
export const addRequest = (data) =>
  addDoc(collection(db, 'requests'), { ...data, createdAt: serverTimestamp() })

export const getRequests = async () => {
  const snap = await getDocs(collection(db, 'requests'))
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export const updateRequest = (id, data) => updateDoc(doc(db, 'requests', id), data)
export const deleteRequest = (id) => deleteDoc(doc(db, 'requests', id))

// --- Users ---
export const getUsers = async () => {
  const snap = await getDocs(collection(db, 'users'))
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export const updateUserRole = (id, role) => updateDoc(doc(db, 'users', id), { role })
