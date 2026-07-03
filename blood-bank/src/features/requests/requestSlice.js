import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchRequests, createRequest, editRequest, removeRequest } from './requestAPI'

export const loadRequests = createAsyncThunk('requests/load', async (_, { rejectWithValue }) => {
  try { return await fetchRequests() }
  catch (err) { return rejectWithValue(err.message) }
})

export const addRequest = createAsyncThunk('requests/add', async (data, { rejectWithValue }) => {
  try { await createRequest(data); return await fetchRequests() }
  catch (err) { return rejectWithValue(err.message) }
})

export const updateRequest = createAsyncThunk('requests/update', async ({ id, data }, { rejectWithValue }) => {
  try { await editRequest(id, data); return await fetchRequests() }
  catch (err) { return rejectWithValue(err.message) }
})

export const deleteRequest = createAsyncThunk('requests/delete', async (id, { rejectWithValue }) => {
  try { await removeRequest(id); return await fetchRequests() }
  catch (err) { return rejectWithValue(err.message) }
})

const requestSlice = createSlice({
  name: 'requests',
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    const handle = (thunk) => {
      builder
        .addCase(thunk.pending, (state) => { state.loading = true; state.error = null })
        .addCase(thunk.fulfilled, (state, action) => { state.loading = false; state.list = action.payload })
        .addCase(thunk.rejected, (state, action) => { state.loading = false; state.error = action.payload })
    }
    handle(loadRequests); handle(addRequest); handle(updateRequest); handle(deleteRequest)
  },
})

export default requestSlice.reducer
