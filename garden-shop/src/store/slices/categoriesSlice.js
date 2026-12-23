import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchCategories } from '../../api';

export const getCategories = createAsyncThunk('categories/getAll', async () => {
  return await fetchCategories();
});

const categoriesSlice = createSlice({
  name: 'categories',
  initialState: { list: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCategories.pending, (state) => { state.status = 'loading'; })
      .addCase(getCategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(getCategories.rejected, (state) => { state.status = 'failed'; });
  }
});

export default categoriesSlice.reducer;