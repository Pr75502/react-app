import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const mockProducts = [
    { id: 1, title: "iPhone 15 Pro", description: "Latest Apple smartphone with A17 Pro chip", price: 999, category: "electronics" },
    { id: 2, title: "MacBook Air M2", description: "Thin and light laptop with Apple silicon", price: 1099, category: "electronics" },
    { id: 3, title: "AirPods Pro", description: "Wireless earbuds with active noise cancellation", price: 249, category: "electronics" },
    { id: 4, title: "Levi's 501 Jeans", description: "Classic fit jeans for men", price: 69, category: "clothing" },
    { id: 5, title: "Nike Air Force 1", description: "Iconic white sneakers", price: 110, category: "clothing" },
    { id: 6, title: "The Great Gatsby Book", description: "Classic novel by F. Scott Fitzgerald", price: 12, category: "books" },
    { id: 7, title: "Instant Pot Duo", description: "7-in-1 electric pressure cooker", price: 99, category: "home" },
    { id: 8, title: "Kindle Paperwhite", description: "Waterproof e-reader with 6.8\" display", price: 139, category: "electronics" },
    { id: 9, title: "YETI Rambler", description: "Vacuum insulated stainless steel tumbler", price: 39, category: "home" },
    { id: 10, title: "Sony WH-1000XM5", description: "Premium noise cancelling headphones", price: 399, category: "electronics" }
];

export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async (searchTerm, { rejectWithValue }) => {
        try {
          
            await new Promise(resolve => setTimeout(resolve, 300));
            if (!searchTerm.trim()) {
                return mockProducts;
            }
            const lowercasedTerm = searchTerm.toLowerCase();
            const filtered = mockProducts.filter(product =>
                product.title.toLowerCase().includes(lowercasedTerm) ||
                product.description.toLowerCase().includes(lowercasedTerm)
            );
            return filtered;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const productsSlice = createSlice({
    name: 'products',
    initialState: {
        items: [],
        searchTerm: '',
        status: 'idle',
        error: null
    },
    reducers: {
        setSearchTerm: (state, action) => {
            state.searchTerm = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    }
});

export const { setSearchTerm } = productsSlice.actions;

export default productsSlice.reducer;
