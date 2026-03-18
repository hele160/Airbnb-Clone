import { memo, useEffect } from "react";
import { shallowEqual, useDispatch, useSelector } from "react-redux";

import { HomeWrapper } from "./style";
import HomeBanner from "./c-cpns/home-banner";
import { fetchHomeDataAction } from "@/store/modules/home";
import HomeSectionV1 from "./c-cpns/home-section-v1";

const Home = memo(() => {
  //从Redux中获取数据
  const { goodPriceInfo,highScoreInfo } = useSelector(
    (state) => ({
      goodPriceInfo: state.home.goodPriceInfo,
      highScoreInfo: state.home.highScoreInfo,
    }),
    shallowEqual,
  );
  // 派发异步事件：发送网络请求
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchHomeDataAction());
  }, [dispatch]);
  return (
    <HomeWrapper>
      {/* 首页封面 */}
      <HomeBanner />
      <div className="content">
        {/* high score模块 */}
        <HomeSectionV1 infoData={highScoreInfo} />
        {/* good price模块 */}
        <HomeSectionV1 infoData={goodPriceInfo} />
      </div>
    </HomeWrapper>
  );
});

export default Home;
