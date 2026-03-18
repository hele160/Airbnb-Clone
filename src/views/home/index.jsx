import { memo, useEffect } from "react";
import { shallowEqual, useDispatch, useSelector } from "react-redux";

import SectionHeader from "@/components/section-header";
import { HomeWrapper } from "./style";
import HomeBanner from "./c-cpns/home-banner";
import { fetchHomeDataAction } from "@/store/modules/home";
import HomeSectionV1 from "./c-cpns/home-section-v1";
import HomeSectionV2 from "./c-cpns/home-section-v2";
import RoomList from "@/components/section-rooms";

const Home = memo(() => {
  //从Redux中获取数据
  const { goodPriceInfo,highScoreInfo,discountInfo } = useSelector(
    (state) => ({
      goodPriceInfo: state.home.goodPriceInfo,
      highScoreInfo: state.home.highScoreInfo,
      discountInfo: state.home.discountInfo,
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
      <HomeBanner />
      <div className="content">
        {/* 折扣数据 */}
        <div className="discount">
          <SectionHeader title={discountInfo.title} subtitle={discountInfo.subtitle} ></SectionHeader>
          <RoomList roomList={discountInfo?.dest_list?.["成都"]} itemWidth="33.3333%"  />
        </div>
        {/* <HomeSectionV2  /> */}
        <HomeSectionV1 infoData={highScoreInfo} />
        <HomeSectionV1 infoData={goodPriceInfo} />
      </div>
    </HomeWrapper>
  );
});

export default Home;
