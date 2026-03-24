import useScrollPosition from "@/hooks/useScrollPosition";
import classNames from "classnames";
import React, { memo, useState } from "react";
import { shallowEqual, useSelector } from "react-redux";
import { ThemeProvider } from "styled-components";
import HeaderCenter from "./c-cpns/header-center";
import HeaderLeft from "./c-cpns/header-left";
import HeaderRight from "./c-cpns/header-right";
import { HeaderWrapper, SearchAreaWrapper } from "./style";

const AppHeader = memo(() => {
  // 主动点击搜索状态
  const [isSearch, setIsSearch] = useState(false);

  const { headerConfig } = useSelector(
    (state) => ({
      headerConfig: state.main.headerConfig,
    }),
    shallowEqual,
  );
  const { isFixed, topAlpha } = headerConfig;

  // 获取当前滚动的位置
  const { scrollY } = useScrollPosition();

  // 位于最顶部时显示透明
  const isAlpha = topAlpha && scrollY === 0;
  // 处于顶部透明状态 or 主动点击时显示大搜索栏
  const showSearch = isAlpha || isSearch;

  function openSearchHandle() {
    setIsSearch(true);
  }

  function closeSearchHandle() {
    setIsSearch(false);
  }

  return (
    // 主题换肤，当点击
    <ThemeProvider theme={{ isAlpha }}>
      <HeaderWrapper className={classNames({ fixed: isFixed })}>
        <div className="content">
          <div className="top">
            <HeaderLeft />
            <HeaderCenter
              isSearch={showSearch}
              searchBarClick={openSearchHandle}
            />
            <HeaderRight />
          </div>
          <SearchAreaWrapper $isSearch={showSearch} />
        </div>
        {/* 只有显示大搜索栏且不位于最顶部时才显示遮盖层，并且当点击该遮盖层时会隐藏大搜索栏 */}
        {showSearch && !isAlpha && (
          <div className="cover" onClick={closeSearchHandle}></div>
        )}
      </HeaderWrapper>
    </ThemeProvider>
  );
});

export default AppHeader;
