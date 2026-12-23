import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchAllProducts, fetchProductsByCategory, fetchProductById } from '../../api';

export const getAllProducts = createAsyncThunk('products/getAll', async () => {
  return await fetchAllProducts();
});

export const getProductsByCategory = createAsyncThunk('products/getByCategory', async (id) => {
  return await fetchProductsByCategory(id);
});

export const getProductById = createAsyncThunk('products/getById', async (id) => {
  return await fetchProductById(id);
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { list: [], currentProduct: null, status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllProducts.fulfilled, (state, action) => {
        state.list = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(getProductsByCategory.fulfilled, (state, action) => {
        // Защита от разных форматов ответа бэкенда
        const payload = action.payload;
        if (Array.isArray(payload)) {
          state.list = payload;
        } else if (payload && Array.isArray(payload.data)) {
          state.list = payload.data;
        } else if (payload && Array.isArray(payload.products)) {
          state.list = payload.products;
        } else {
          state.list = [];
        }
      })
      .addCase(getProductById.fulfilled, (state, action) => {
        const payload = action.payload;
        if (Array.isArray(payload)) {
          state.currentProduct = payload[0] || null;
        } else {
          state.currentProduct = payload || null;
        }
      });
  }
});

export default productsSlice.reducer;