import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './store/features/cartSlice';

export default configureStore({
  reducer: {
    cart: cartReducer
  },
})