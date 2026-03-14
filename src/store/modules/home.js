import { getHomeGoodPriceData } from "@/services";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// 异步网络请求操作
export const fetchHomeDataAction = createAsyncThunk("fetchData", async () => {
  // 在路由中执行异步操作，获取数据的操作在services封装成函数并导入
  const res = await getHomeGoodPriceData();
  return res;
})

const homeSlice = createSlice({
  name: "home",
  initialState: {
    goodPriceInfo: {}
  },
  reducers: {
    changeGoodPriceInfoAction(state, action) {
      state.goodPriceInfo = action.payload
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchHomeDataAction.fulfilled, (state, { payload }) => {
      state.goodPriceInfo = payload;
    });
  }
})

export const { changeGoodPriceInfoAction } = homeSlice.actions

// reducer是为了接收actions并且找到对应切片的方法并修改，相当于执行官
export default homeSlice.reducer