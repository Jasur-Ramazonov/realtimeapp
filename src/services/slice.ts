import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userId: "39",
};

export const mySlice = createSlice({
  name: "mySlice",
  initialState,
  reducers: {
    setUserId: (state, action) => {
      console.log(action.payload);
      state.userId = action.payload;
    },
  },
});

export const { setUserId } = mySlice.actions;
