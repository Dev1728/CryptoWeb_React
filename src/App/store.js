
import { configureStore } from '@reduxjs/toolkit';
import { cryptoAPI } from '../Services/cryptoAPI'; // same file that exports createApi
import { setupListeners } from '@reduxjs/toolkit/query';
import { newsAPI } from '../Services/cryptoNewsAPI';

export const store = configureStore({
  reducer: {
    [cryptoAPI.reducerPath]: cryptoAPI.reducer,
    [newsAPI.reducerPath]: newsAPI.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(cryptoAPI.middleware ,newsAPI.middleware),
  devTools:'production',
});

setupListeners(store.dispatch);
