import { configureStore } from '@reduxjs/toolkit';
import vendorReducer from './slices/vendorSlice';
import productReducer from './slices/productSlice';

export const store = configureStore({
  reducer: {
    vendors: vendorReducer,
    products: productReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
