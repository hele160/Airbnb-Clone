import { createSlice } from "@reduxjs/toolkit";

const detailSlice = createSlice({
  name: "detail",

  initialState: {
    detailInfo:{}
  },
  reducers: {
    changeDtailInfoAction(state, {payload}) {
      state.detailInfo = payload;
    }
  }
})

export const [changeDtailInfoAction] = detailSlice.actions
export default detailSlice.reducer