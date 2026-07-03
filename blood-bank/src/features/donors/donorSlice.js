import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchDonors, createDonor, editDonor, removeDonor } from './donorAPI'

export const loadDonors = createAsyncThunk('donors/load', async (_, { rejectWithValue }) => {
  try { return await fetchDonors() }
  catch (err) { return rejectWithValue(err.message) }
})

export const addDonor = createAsyncThunk('donors/add', async (data, { rejectWithValue }) => {
  try { await createDonor(data); return await fetchDonors() }
  catch (err) { return rejectWithValue(err.message) }
})

export const updateDonor = createAsyncThunk('donors/update', async ({ id, data }, { rejectWithValue }) => {
  try { await editDonor(id, data); return await fetchDonors() }
  catch (err) { return rejectWithValue(err.message) }
})

export const deleteDonor = createAsyncThunk('donors/delete', async (id, { rejectWithValue }) => {
  try { await removeDonor(id); return await fetchDonors() }
  catch (err) { return rejectWithValue(err.message) }
})

const donorSlice = createSlice({
  name: 'donors',
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    const handle = (thunk) => {
      builder
        .addCase(thunk.pending, (state) => { state.loading = true; state.error = null })
        .addCase(thunk.fulfilled, (state, action) => { state.loading = false; state.list = action.payload })
        .addCase(thunk.rejected, (state, action) => { state.loading = false; state.error = action.payload })
    }
    handle(loadDonors); handle(addDonor); handle(updateDonor); handle(deleteDonor)
  },
})

export default donorSlice.reducer
