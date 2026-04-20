import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import * as productService from "./productService"

const initialState = {
    products: [],
    categories: [],
    selectedCategory: "",
    total: 0,
    currentPage: 1,
    limit: 10,
    isLoading: false,
    isError: false,
    message: "",
}

export const getProducts = createAsyncThunk(
    "product/getAll",
    async ({ limit, skip }, thunkAPI) => {
        try {
            return await productService.fetchProducts({ limit, skip })
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || error.message)
        }
    }
)

export const getProductsByCategory = createAsyncThunk(
    "product/getByCategory",
    async ({ category, limit, skip }, thunkAPI) => {
        try {
            return await productService.fetchProductsByCategory({ category, limit, skip })
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || error.message)
        }
    }
)

export const getCategories = createAsyncThunk(
    "product/getCategories",
    async (_, thunkAPI) => {
        try {
            return await productService.fetchCategories()
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || error.message)
        }
    }
)

const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
        setCategory: (state, action) => {
            state.selectedCategory = action.payload
            state.currentPage = 1
        },
        setPage: (state, action) => {
            state.currentPage = action.payload
        },
        resetProductState: (state) => {
            state.isError = false
            state.isLoading = false
            state.message = ""
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getProducts.pending, (state) => {
                state.isLoading = true
            })
            .addCase(getProducts.fulfilled, (state, action) => {
                state.isLoading = false
                state.products = action.payload.products
                state.total = action.payload.total
            })
            .addCase(getProducts.rejected, (state, action) => {
                state.isLoading = false
                state.isError = true
                state.message = action.payload
            })

            .addCase(getProductsByCategory.pending, (state) => {
                state.isLoading = true
            })
            .addCase(getProductsByCategory.fulfilled, (state, action) => {
                state.isLoading = false
                state.products = action.payload.products
                state.total = action.payload.total
            })
            .addCase(getProductsByCategory.rejected, (state, action) => {
                state.isLoading = false
                state.isError = true
                state.message = action.payload
            })

            .addCase(getCategories.fulfilled, (state, action) => {
                state.categories = action.payload
            })
    },
})

export const { setCategory, setPage, resetProductState } = productSlice.actions
export default productSlice.reducer
