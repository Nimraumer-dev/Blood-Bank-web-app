import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { loginWithEmail, registerWithEmail, logoutUser } from './authAPI'

export const login = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  try {
    return await loginWithEmail(email, password)
  } catch (err) {
    return rejectWithValue(err.message)
  }
})

export const register = createAsyncThunk('auth/register', async ({ email, password, displayName }, { rejectWithValue }) => {
  try {
    return await registerWithEmail(email, password, displayName)
  } catch (err) {
    return rejectWithValue(err.message)
  }
})

export const logout = createAsyncThunk('auth/logout', async () => {
  await logoutUser()
})

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, loading: false, initializing: true, error: null },
  reducers: {
    setUser(state, action) {
      state.user = action.payload
      state.initializing = false
    },
    clearError(state) { state.error = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => { state.loading = true; state.error = null })
      .addCase(login.fulfilled, (state, action) => { state.loading = false; state.user = action.payload })
      .addCase(login.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(register.pending, (state) => { state.loading = true; state.error = null })
      .addCase(register.fulfilled, (state, action) => { state.loading = false; state.user = action.payload })
      .addCase(register.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(logout.fulfilled, (state) => { state.user = null })
  },
})

export const { setUser, clearError } = authSlice.actions
export default authSlice.reducer
