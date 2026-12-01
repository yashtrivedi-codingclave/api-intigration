import { configureStore } from "@reduxjs/toolkit";
import { contactApi } from "./services/contactApi";
import { authApi } from "./services/authApi";

export const store = configureStore({
  reducer: {
    [contactApi.reducerPath]: contactApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(contactApi.middleware, authApi.middleware),
});
