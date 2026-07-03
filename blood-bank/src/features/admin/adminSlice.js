import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getUsers, updateUserRole } from '../../services/rtdbService'

export const loadUsers = createAsyncThunk('admin/loadUsers', async (_, { rejectWithValue }) => {
  try { return await getUsers() }
  catch (err) { return rejectWithValue(err.message) }
})

export const changeUserRole = createAsyncThunk('admin/changeRole', async ({ id, role }, { rejectWithValue }) => {
  try { await updateUserRole(id, role); return { id, role } }
  catch (err) { return rejectWithValue(err.message) }
})

const adminSlice = createSlice({
  name: 'admin',
  initialState: { users: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadUsers.pending, (state) => { state.loading = true; state.error = null })
      .addCase(loadUsers.fulfilled, (state, action) => { state.loading = false; state.users = action.payload })
      .addCase(loadUsers.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(changeUserRole.fulfilled, (state, action) => {
        const u = state.users.find(u => u.id === action.payload.id)
        if (u) u.role = action.payload.role
      })
  },
})

export default adminSlice.reducer
