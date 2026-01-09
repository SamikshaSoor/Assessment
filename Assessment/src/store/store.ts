import { configureStore } from '@reduxjs/toolkit';
import vendorReducer from './slices/vendorSlice';

export const store = configureStore({
  reducer: {
    vendors: vendorReducer,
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