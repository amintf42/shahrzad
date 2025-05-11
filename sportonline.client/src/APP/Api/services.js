import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import axios from "axios";

import fetchToken from "./fetchToken";

// First, define the async thunk actions
export const apiCall = createAsyncThunk(
  "complex/apiCall",
  async (_, { rejectWithValue }) => {
    try {
      const token = await fetchToken();
      if (!token) {
        return rejectWithValue("Token not available");
      }
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/getcomplex/GetAllComplex`,
        {
          headers: {
            Authorization: JSON.parse(localStorage.getItem("apiToken")) || token,
          },
        }
      );
      const groupedData = response.data.resultData.result.complex.reduce(
        (acc, item) => {
          const { region } = item;
          if (acc[region]) {
            acc[region].push(item);
          } else {
            acc[region] = [item];
          }
          return acc;
        },
        {}
      );
      const groupedDataRegion = Object.entries(groupedData).map(
        ([region, items]) => ({
          region: Number(region),
          items,
        })
      );
      console.log(groupedDataRegion);
      return {
        data: response.data.resultData.result.complex,
        groupData: groupedDataRegion,
      };
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const getComplexByFilter = createAsyncThunk(
  "complex/GetComplexByFilter",
  async (arg, { rejectWithValue }) => {
    const data = {
      complexTitle: arg?.complexTitle,
      assetType: arg?.assetType,
      complexType: arg?.complexType,
      complexGender: arg?.gender,
      fieldTitle: arg?.complexType,
      courseType: arg?.courseType,
      region: arg?.region,
    };
    try {
      const token = await fetchToken();
      if (!token) {
        // Handle the case when the token is not available
        return rejectWithValue("Token not available");
      }
      const response = await axios.get(
        `${
          process.env.REACT_APP_API_URL
        }/getcomplex/GetComplexByFilter?ComplexTitle=${
          arg?.complexTitle || ""
        }&AssetType=${
          arg?.assetType?.length == 2
            ? `${arg?.assetType[0]},${arg?.assetType[1]}`
            : arg?.assetType?.length == 1
            ? arg?.assetType[0]
            : ""
        }&ComplexType=${
          arg?.complexType?.length == 2
            ? ""
            : arg?.complexType?.length == 1
            ? arg?.complexType[0] == "استخر"
              ? 274
              : ""
            : ""
        }&ComplexGender=${
          arg?.gender?.length == 2
            ? ""
            : arg?.gender?.length == 1
            ? arg?.gender[0] == "آقایان"
              ? 252
              : 215
            : ""
        }&FieldTitle=${arg?.fieldTitle || ""}&CourseType=${
          parseInt(arg?.courseType) || ""
        }&Region=${parseInt(arg?.region) || ""}`,
        {
          headers: {
            Authorization: JSON.parse(localStorage.getItem("apiToken")) || token,
          },
        }
      );
      const groupedData = response?.data?.resultData?.result.reduce(
        (acc, item) => {
          const { region } = item;
          if (acc[region]) {
            acc[region].push(item);
          } else {
            acc[region] = [item];
          }
          return acc;
        },
        {}
      );
      const groupedDataRegion = Object.entries(groupedData).map(
        ([region, items]) => ({
          region: Number(region),
          items,
        })
      );
      console.log(groupedDataRegion);
      const complex = response?.data?.resultData?.result.map((item) => {
        return item;
      });
      return {
        data: complex,
        groupData: groupedDataRegion,
      };
    } catch (error) {
      return rejectWithValue(error?.response?.data);
    }
  }
);

export const getComplexAssets = createAsyncThunk(
  "complex/getComplexAssets",
  async (arg, { rejectWithValue }) => {
    try {
      const token = await fetchToken();
      if (!token) {
        // Handle the case when the token is not available
        return rejectWithValue("Token not available");
      }

      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/getcomplex/GetComplexAssets?id=${arg}`,
        {
          headers: {
            Authorization: JSON.parse(localStorage.getItem("apiToken")) || token,
          },
        }
      );

      return response.data.resultData.result.complex;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);
export const getComplexField = createAsyncThunk(
  "complex/getComplexField",
  async (arg, { rejectWithValue }) => {
    try {
      const token = await fetchToken();
      if (!token) {
        // Handle the case when the token is not available
        return rejectWithValue("Token not available");
      }

      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/getcomplex/GetComplexField?complexId=${arg.id}&Gender=${arg.value}`,
        {
          headers: {
            Authorization: JSON.parse(localStorage.getItem("apiToken")) || token,
          },
        }
      );
      const data = response.data.resultData.result.map((el, index) => {
        return {
          value: el.fieldId,
          label: el.field,
        };
      });
      return data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const getComplexById = createAsyncThunk(
  "complex/getComplexById",
  async (arg, { rejectWithValue }) => {
    try {
      const token = await fetchToken();
      if (!token) {
        // Handle the case when the token is not available
        return rejectWithValue("Token not available");
      }

      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/getcomplex/GetComplexById?id=${arg}`,
        {
          headers: {
            Authorization: JSON.parse(localStorage.getItem("apiToken")) || token,
          },
        }
      );

      return response.data.resultData.result;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);
const complexSlice = createSlice({
  name: "complex",
  initialState: {
    loading: false,
    isLoading: false,
    detailsLoading: false,
    list: [],
    regionData: [],
    details: {},
    assets: [],
    sportFields: [],
    sessions: [],
    allData: null,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(
        (action) =>
          action.type === getComplexByFilter.pending.type ||
          action.type === apiCall.pending.type ||
          action.type === getComplexById.pending.type ||
          action.type === getComplexAssets.pending.type,
        (state) => {
          state.loading = true;
          state.error = null;

          state.detailsLoading = true;
        }
      )
      .addMatcher(
        (action) => action.type === getComplexField.pending.type,
        (state) => {
          state.isLoading = true;
        }
      )
      .addMatcher(
        (action) =>
          action.type === getComplexByFilter.fulfilled.type ||
          action.type === apiCall.fulfilled.type,
        (state, action) => {
          state.loading = false;
          state.list = action.payload.data.complex;
          state.allData = action.payload.data;
          state.regionData = action.payload.groupData;
        }
      )
      .addMatcher(
        (action) =>
          action.type === getComplexByFilter.fulfilled.type ||
          action.type === apiCall.fulfilled.type,
        (state, action) => {
          state.loading = false;
          state.list = action.payload.data;
          state.allData = action.payload.data;
          state.regionData = action.payload.groupData;
        }
      )
      .addMatcher(
        (action) => action.type === getComplexAssets.fulfilled.type,
        (state, action) => {
          state.loading = false;
          state.assets = action.payload;
        }
      )
      .addMatcher(
        (action) => action.type === getComplexField.fulfilled.type,
        (state, action) => {
          state.isLoading = false;
          state.sportFields = action.payload;
        }
      )
      .addMatcher(
        (action) => action.type === getComplexById.fulfilled.type,
        (state, action) => {
          state.detailsLoading = false;
          state.details = action.payload;
        }
      )
      .addMatcher(
        (action) =>
          action.type === getComplexByFilter.rejected.type ||
          action.type === apiCall.rejected.type ||
          action.type === getComplexById.rejected.type,
        (state, action) => {
          state.loading = false;
          state.detailsLoading = false;
          state.error = action.payload;
        }
      );
  },
});

export default complexSlice.reducer;
