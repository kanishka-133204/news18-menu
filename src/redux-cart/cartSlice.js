import { createSlice } from '@reduxjs/toolkit';

// Mock products — fake API data
export const mockProducts = [
  { id: 1, name: "iPhone 15", price: 79999 },
  { id: 2, name: "Samsung TV", price: 49999 },
  { id: 3, name: "Nike Shoes", price: 8999 },
  { id: 4, name: "Laptop Bag", price: 2999 },
];

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],      // cart mein jo items hain
    loading: false, // API call chal rahi hai ya nahi
    products: [],   // API se aaye products
  },
  reducers: {
    // Item add karo cart mein
    addItem: (state, action) => {
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) {
        existing.qty += 1; // pehle se hai — qty badhao
      } else {
        state.items.push({ ...action.payload, qty: 1 }); // naya item add karo
      }
    },

    // Item remove karo cart se
    removeItem: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);
    },

    // Quantity update karo
    updateQty: (state, action) => {
      const item = state.items.find(i => i.id === action.payload.id);
      if (item) {
        item.qty = action.payload.qty;
      }
    },

    // API se products set karo
    setProducts: (state, action) => {
      state.products = action.payload;
      state.loading = false;
    },

    // Loading state set karo
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

// Actions export karo — components mein use honge
export const { addItem, removeItem, updateQty, setProducts, setLoading } = cartSlice.actions;

// Thunk — async function jo API call karta hai
// Redux mein async ke liye yeh extra step chahiye
export const fetchProducts = () => async (dispatch) => {
  dispatch(setLoading(true));
  await new Promise(res => setTimeout(res, 1000)); // 1 sec mock delay
  dispatch(setProducts(mockProducts));
};

// Selector — total price calculate karo
// useSelector ke saath use hoga
export const selectTotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.qty, 0);

export default cartSlice.reducer;