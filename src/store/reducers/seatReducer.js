// src/redux/slices/seatSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import api from "../../api/api";

export const fetchPerformanceSeats = createAsyncThunk(
  "performanceSeats/fetchPerformanceSeats",
  async (performanceId) => {
    const response = await api.get( `/public/performance/${performanceId}/seat` );

    

    return response.data;
  }
);


export const fetchAdminPerformanceSeats = createAsyncThunk(

    "performanceSeats/fetchAdminPerformanceSeats",

    async (performanceId, { rejectWithValue }) => {

        try {

            const { data } = await api.get(
                `/admin/performances/${performanceId}/seats`
            );

            return data;

        } catch (error) {

            return rejectWithValue(
                error?.response?.data?.message ||
                "Dohvat sjedala izvedbe nije uspio."
            );
        }
    }
);

const seatReducer = createSlice({
  name: "performanceSeats",
 initialState: {

    performanceSeats: [],
    selectedSeats: [],
    loading: false,
    error: null,

    // Administratorski prikaz
    adminPerformanceSeats: [],
    adminSeatsLoading: false,
    adminSeatsError: null,
    adminSeatsPerformanceId: null,
    adminSeatsRequestId: null,
},
  reducers: {
   toggleSeat: (state, action) => {
  const performanceSeat = action.payload;

  const exists = state.selectedSeats.find(
    (s) => s.performanceSeatId === performanceSeat.performanceSeatId
  );

  if (exists) {
    state.selectedSeats = state.selectedSeats.filter(
      (s) => s.performanceSeatId !== performanceSeat.performanceSeatId
    );
  } else {
    state.selectedSeats.push(performanceSeat);
  }
},
    clearSelectedSeats: (state) => {
      state.selectedSeats = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPerformanceSeats.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPerformanceSeats.fulfilled, (state, action) => {
        
        
        state.loading = false;
        state.performanceSeats = action.payload;
      })
      .addCase(fetchPerformanceSeats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(
    fetchAdminPerformanceSeats.pending,
    (state, action) => {

        state.adminSeatsLoading = true;
        state.adminSeatsError = null;
        state.adminPerformanceSeats = [];

        state.adminSeatsPerformanceId =
            action.meta.arg;

        state.adminSeatsRequestId =
            action.meta.requestId;
    }
)

.addCase(
    fetchAdminPerformanceSeats.fulfilled,
    (state, action) => {

        if (
            state.adminSeatsRequestId !==
            action.meta.requestId
        ) return;

        state.adminSeatsLoading = false;
        state.adminPerformanceSeats = action.payload;
        state.adminSeatsError = null;
        state.adminSeatsRequestId = null;
    }
)

.addCase(
    fetchAdminPerformanceSeats.rejected,
    (state, action) => {

        if (
            state.adminSeatsRequestId !==
            action.meta.requestId
        ) return;

        state.adminSeatsLoading = false;
        state.adminPerformanceSeats = [];

        state.adminSeatsError =
            action.payload ||
            action.error.message;

        state.adminSeatsRequestId = null;
    }
);

      
  },
});

export const { toggleSeat, clearSelectedSeats } = seatReducer.actions;
export default seatReducer.reducer;