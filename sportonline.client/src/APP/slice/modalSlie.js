import { createSlice } from "@reduxjs/toolkit";

const modalHolder = createSlice({
  name: "modal",
  initialState: {},
  reducers: {
    modalData: (state, action) => {
      console.log(action);
      return action.payload;
    },
  },
});
export const { modalData } = modalHolder.actions;

export default modalHolder.reducer;
