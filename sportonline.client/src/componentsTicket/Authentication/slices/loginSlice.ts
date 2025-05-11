import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getUrl } from "../../APP/picker/utils";
const initialState = {
  user: null,
  isAuthenticated: JSON.parse(
    sessionStorage.getItem("isAuthenticated") || "false"
  ),
  isLoading: false,
  error: null,
};

const userSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      localStorage.clear();
      sessionStorage.clear();
    },
  },
});

export const { logout, login } = userSlice.actions;
export default userSlice.reducer;
