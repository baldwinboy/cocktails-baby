import { configureStore } from "@reduxjs/toolkit";
import { cocktailApi } from "./cocktailApi";
import { setupListeners } from "@reduxjs/toolkit/query/react";
import favouritesReducer from "./favouritesSlice";

export const store = configureStore({
  reducer: {
    [cocktailApi.reducerPath]: cocktailApi.reducer,
    favourites: favouritesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(cocktailApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

setupListeners(store.dispatch);
