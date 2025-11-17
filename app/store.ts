import { configureStore } from "@reduxjs/toolkit";
import { animeApi } from "./services/anime";
import { errorLoggerMiddleware } from "./lib/error-logger-middleware";

export const store = configureStore({
  reducer: {
    [animeApi.reducerPath]: animeApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(animeApi.middleware)
      .concat(errorLoggerMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
