import React, { memo, useState, useRef } from "react";
import { CSSTransition } from "react-transition-group";
import { CenterWrapper } from "./style";
import SearchTitles from "@/assets/data/search_titles";
import IconSearch from "@/assets/svg/icon_search";
import SearchTabs from "./c-cpns/search-tabs";
import SearchSections from "./c-cpns/search-sections";

const HeaderCenter = memo((props) => {
  const { isSearch, searchBarClick } = props;

  // 解决过渡库与React的适配问题
  const barRef = useRef(null);
  const detailRef = useRef(null);

  // 0为搜索房源，1为搜索体验
  const [tabIndex, setTabIndex] = useState(0);
  const titles = SearchTitles.map((item) => item.title);

  function searchBarClickHandle() {
    if (searchBarClick) searchBarClick();
  }

  return (
    <CenterWrapper>
      {/* 当不处于大搜索状态显示该过渡效果 */}
      <CSSTransition
        in={!isSearch}
        classNames="bar"
        timeout={250}
        // 退出时自动卸载组件
        unmountOnExit={true}
        nodeRef={barRef}
      >
        <div ref={barRef} className="search-bar" onClick={searchBarClickHandle}>
          <div className="text">搜索房源和体验</div>
          <div className="icon">
            <IconSearch />
          </div>
        </div>
      </CSSTransition>
      {/* 处于大搜索时显示该图标过渡效果 */}
      <CSSTransition
        in={isSearch}
        classNames="detail"
        timeout={250}
        unmountOnExit={true}
        nodeRef={detailRef}
      >
        <div ref={detailRef} className="search-detail">
          <SearchTabs titles={titles} tabClick={setTabIndex} />
          <div className="infos">
            <SearchSections searchInfos={SearchTitles[tabIndex].searchInfos} />
          </div>
        </div>
      </CSSTransition>
    </CenterWrapper>
  );
});

export default HeaderCenter;
