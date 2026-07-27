import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

// Redux store — poori app ka global state yahan hai
const store = configureStore({
  reducer: {
    cart: cartReducer,  // cart slice yahan register kiya
  },
});

export default store;