import { createSlice } from "@reduxjs/toolkit";

const testSlice = createSlice({
  name: "test",
  initialState: { value: 0 },
  reducers: {
    increase: (state) => { state.value += 1; },
  },
});

export const { increase } = testSlice.actions;
export default testSlice.reducer;
