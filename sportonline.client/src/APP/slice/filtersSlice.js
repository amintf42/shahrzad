import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
  name: "filtersSlice",
  initialState: {
    gender: [],
    complexType: [],
    assetType: [],
    region: 0,
    complexTitle: "",
    isShowingRegions: false,
  },
  reducers: {
    updateFilters: (state, action) => {
      return {
        ...state,
        ...action.payload,
      };
    },
  },
});

export const { updateFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
