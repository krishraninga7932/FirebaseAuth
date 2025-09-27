import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { db } from "../../firebase";
import { ref, get, push, set, remove, update } from "firebase/database";

// fetch
export const fetchTrips = createAsyncThunk("trips/fetchTrips", async () => {
  const snapshot = await get(ref(db, "trips"));
  if (snapshot.exists()) {
    return Object.values(snapshot.val());
  }
  return [];
});

export const addUserTrip = createAsyncThunk("trips/addUserTrip", async (newUser) => {
  const userRef = ref(db, "trips");
  const newRef = push(userRef);
  await set(newRef, newUser);
  return { id: newRef.key, ...newUser };
});

const userSlice = createSlice({
  name: "trips",
  initialState: {
    list: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTrips.pending, (state) => {
        state.status = "Loading";
      })
      .addCase(fetchTrips.fulfilled, (state, action) => {
        state.status = "Successfull";
        state.list = action.payload;
      })
      .addCase(fetchTrips.rejected, (state, action) => {
        state.status = "Failed";
        state.error = action.error.message;
      })
      .addCase(addUserTrip.fulfilled, (state, action) => {
        state.list.push(action.payload);
      });
  },
});

export default userSlice.reducer;
