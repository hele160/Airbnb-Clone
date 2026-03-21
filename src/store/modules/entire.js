import { getEntireRoomList } from "@/services";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


export const fetchEntireDataAction = createAsyncThunk("entire/fetchData", async (newCurrentPage, { dispatch,getState }) => {
  dispatch(changeCurrentPageAction(newCurrentPage));
  // 获取页面，计算offset，进行进一步的数据请求
  const currentPage = getState().entire.currentPage
  const res = await getEntireRoomList(currentPage * 20, 20)
  return res
})

const entireSlice = createSlice({
  name: "entire",
  initialState: {
    currentPage: 0,
    // 页码对应的房间列表
    roomList: [],
    totalCount: 0,
    isLoading: false
  },
  reducers: {
    changeCurrentPageAction(state, action) {
      state.currentPage = action.payload
    },
    changeRoomListAction(state, action) {
      state.roomList = action.payload
    },
    changeTotalCountAction(state, action) {
      state.totalCount = action.payload
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchEntireDataAction.pending, (state) => {
      state.isLoading = true
    })
      .addCase(fetchEntireDataAction.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.roomList = payload.list;
        state.totalCount = payload.totalCount;
      })
      .addCase(fetchEntireDataAction.rejected, (state) => {
        state.isLoading = false;
        console.error("请求房源列表失败");
      })
  }
})

export const { changeCurrentPageAction, changeRoomListAction, changeTotalCountAction } = entireSlice.actions;
export default entireSlice.reducer