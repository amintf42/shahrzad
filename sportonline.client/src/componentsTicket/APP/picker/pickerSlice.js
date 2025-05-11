import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  Container,
  Button,
  Col,
  Form,
  InputGroup,
  Modal,
  Row,
} from "react-bootstrap";

import axios from "axios";
import { getToken, getUrl } from "./utils";

export const loadPicker = createAsyncThunk(
  "picker/loadPicker",
  async ({ url, picker, condition, parentField }, thunkAPI) => {
    try {
      const response = await axios.get(
        getUrl(
          `Picker/List?Picker=${url}&condition=${
            condition ? condition : null
          }&parentField=${parentField ? parentField : null}`
        ),
        {
          headers: { Authorization: getToken() },
        }
      );

      return { picker, list: response.data.result };
    } catch (error) {
      // Handle errors or dispatch another action
      console.error("Error fetching picker:", error);
      throw error;
    }
  }
);
export const loadSelectorOptions = createAsyncThunk(
  "picker/loadSelectorOptions",
  async ({ url, picker }, thunkAPI) => {
    try {
      const response = await axios.get(
        getUrl(`Picker/List?Picker=${url}&condition=null&parentField=null`),
        {
          headers: { Authorization: getToken() },
        }
      );

      return { picker, list: response.data.result };
    } catch (error) {
      // Handle errors or dispatch another action
      console.error("Error fetching picker:", error);
      throw error;
    }
  }
);
const pickerSlice = createSlice({
  name: "picker",
  initialState: {
    pickers: {},
    isLoading: false,
    error: false,
    isSuccess: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadPicker.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loadPicker.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        const { picker, list } = action.payload;
        state.pickers[picker] = list;
        // localStorage.setItem("pickers", JSON.stringify(state.pickers));
      })
      .addCase(loadSelectorOptions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        const { picker, list } = action.payload;
        const mappedList = list.map((el) => ({
          value: parseInt(el.id),
          label: el.title ? el.title : el.name,
        }));
        state.pickers[picker] = mappedList;
        // localStorage.setItem("pickers", JSON.stringify(state.pickers));
      })
      .addCase(loadPicker.rejected, (state, action) => {
        state.isLoading = false;
        state.error = true;
      });
  },
});

export const { setPickerList } = pickerSlice.actions;
export default pickerSlice.reducer;
