import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: null,
    me: null,
  },
  reducers: {
    setAuthData: (state, action) => {
      state.token = action.payload.token;
      state.me = action.payload.me;
    },
    clearAuth: (state) => {
      state.token = null;
      state.me = null;
    }
  },
});

export const { setAuthData, clearAuth } = authSlice.actions;
export default authSlice.reducer;
