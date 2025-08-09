import { configureStore } from "@reduxjs/toolkit";
import { mySlice } from "./slice";

export const store = configureStore({
  reducer: {
    myReducer: mySlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
