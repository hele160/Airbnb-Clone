import { memo, useEffect } from "react";
import { shallowEqual, useDispatch, useSelector } from "react-redux";


import { HomeWrapper } from "./style";
import HomeBanner from "./c-cpns/home-banner";
import { fetchHomeDataAction } from "@/store/modules/home";
import SectionHeader from "@/components/section-header";
import RoomItem from "@/components/room-item";

const Home = memo(() => {
  //从Redux中获取数据
  const { goodPriceInfo } = useSelector(
    (state) => ({
      goodPriceInfo: state.home.goodPriceInfo,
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
        {/* good price模块 */}
        <div className="good-price">
          {/* 模块标题 */}
          <SectionHeader title={goodPriceInfo.title}>
            <h2>{goodPriceInfo.title}</h2>
          </SectionHeader>
          {/* 模块内容 */}
          <ul className="room-list" >
            {goodPriceInfo.list?.slice(0,8).map((item) => (
              <RoomItem itemData={item} key={item.id} />
            ))}
          </ul>
        </div>
      </div>

    </HomeWrapper>
  );
});

export default Home;
