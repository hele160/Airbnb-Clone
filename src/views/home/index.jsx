import { memo, useEffect } from "react";
import { shallowEqual, useDispatch, useSelector } from "react-redux";

import { HomeWrapper } from "./style";
import HomeBanner from "./c-cpns/home-banner";
import { fetchHomeDataAction } from "@/store/modules/home";

const Home = memo(() => {
  //从Redux中获取数据
  const {goodPriceInfo} = useSelector((state) => ({
    goodPriceInfo: state.home.goodPriceInfo
  }),shallowEqual)
  // 派发异步事件：发送网络请求
  const dispatch = useDispatch()
  useEffect(()=>{
    dispatch(fetchHomeDataAction())
  },[dispatch])
  return (
    <HomeWrapper>
      {/* 首页封面 */}
      <HomeBanner />
      <div className="content">
        <h2>{goodPriceInfo.title}</h2>
        <ul>
          {
            goodPriceInfo.list?.map(item => <li key={item.id}>{item.name}</li>)
          }
        </ul>
      </div>
    </HomeWrapper>
  );
});

export default Home;
