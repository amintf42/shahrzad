import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import configData from "../../../config.json";
import { getToken, getUrl } from "../../APP/picker/utils";

const initialState = {
  menu: {},
  isLoading: false,
  error: null as string | null,
};

export const menuAsync = createAsyncThunk("auth/login", async () => {
  try {
    // Start loading
    const response = await axios.get(getUrl("/v1/uac/menu/getUsersMenu"), {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
    });
    const { data } = response;

    return response.data;
  } catch (error) {
    throw error;
  }
});

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(menuAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(menuAsync.fulfilled, (state, action) => {
        state.isLoading = false;

        state.menu = action.payload;
      })
      .addCase(menuAsync.rejected, (state, action) => {
        state.isLoading = false;

        state.error = action.error.message || null;
      });
  },
});

export default menuSlice.reducer;
