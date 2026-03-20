import { getHomeGoodPriceData, getHomeHighScoreData,getHomeDiscountData,getHomeHotRecommendData,getHomeLongForData, getHomePlusData } from "@/services";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// 异步网络请求操作
// createAsyncThunk第二个参数可解构{payload,store}，store又可以解构为dispatch和getState，后者可以调用当前状态库的数据， 前者可以直接修改更新状态值。
export const fetchHomeDataAction = createAsyncThunk("fetchData", (payload, { dispatch }) => {
  // 在路由中执行异步操作，获取数据的操作在services封装成函数并导入
  getHomeGoodPriceData().then(res => {
    dispatch(changeGoodPriceInfoAction(res))
  });
  getHomeHighScoreData().then(res => {
    dispatch(changeHighScoreInfoAction(res))
  });
  getHomeDiscountData().then(res => {
    dispatch(changeDiscountInfoAction(res))
  });
  getHomeHotRecommendData().then(res => {
    dispatch(changeHotRecommendInfoAction(res))
  });
  getHomeLongForData().then(res => {
    dispatch(changeLongForInfoAction(res))
  }),
  getHomePlusData().then(res => {
    dispatch(changePlusInfoAction(res))
  })

})

const homeSlice = createSlice({
  name: "home",
  initialState: {
    goodPriceInfo: {},
    highScoreInfo: {},
    discountInfo: {},
    hotRecommendInfo: {},
    longForInfo: {},
    plusInfo: {}
  },
  reducers: {
    changeHighScoreInfoAction(state, action) {
      state.highScoreInfo = action.payload
    },
    changeGoodPriceInfoAction(state, action) {
      state.goodPriceInfo = action.payload
    },
    changeDiscountInfoAction(state, action) {
      state.discountInfo = action.payload
    },
    changeHotRecommendInfoAction(state, action) {
      state.hotRecommendInfo = action.payload
    },
    changeLongForInfoAction(state, action) {
      state.longForInfo = action.payload
    },
    changePlusInfoAction(state, action) {
      state.plusInfo = action.payload
    },

  },
})

// 导出方法，该方法与上面的reducer不一致（但是强制绑定，该方法执行必然导致reducer中的同名方法执行，后者生成Redux会在actions参数中产生一个同名的工具函数），是用来外部调用来生成对应的action的工具函数，然后调用dispatch通过reducer进行实际修改
export const { changeGoodPriceInfoAction, changeHighScoreInfoAction,changeDiscountInfoAction,changeHotRecommendInfoAction,changeLongForInfoAction,changePlusInfoAction} = homeSlice.actions

// reducer是为了接收actions并且找到对应切片的方法并修改，相当于执行官
export default homeSlice.reducer