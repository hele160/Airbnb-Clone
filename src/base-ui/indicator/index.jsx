import PropTypes from "prop-types";
import React, { memo, useEffect, useRef } from "react";
import { IndicatorWrapper } from "./style";

const Indicator = memo((props) => {
  const { currentIndex = 0 } = props;
  const indicatorRef = useRef();

  useEffect(() => {
    const indicatorListEl = indicatorRef.current;
    if (!indicatorListEl) return;

    // 获取indicator-list中的子元素的偏移量和宽度
    const indicatorEl = indicatorListEl.children?.[currentIndex];
    if (!indicatorEl) return;

    const itemOffsetLeft = indicatorEl.offsetLeft;
    const itemWidth = indicatorEl.clientWidth;
    const scrollWidth = indicatorListEl.scrollWidth;
    // 获取indicator-list的宽度
    const contentWidth = indicatorListEl.clientWidth;
    // 获取cerrentIndex对应的元素要滚动的距离
    let distance = itemOffsetLeft - (contentWidth - itemWidth) * 0.5;
    if (distance < 0) distance = 0;

    const maxDistance = scrollWidth - contentWidth;
    if (distance > maxDistance) distance = maxDistance;

    // 位置偏移
    indicatorListEl.style.transform = `translateX(${-distance}px)`;
  }, [currentIndex]);
  return (
    <IndicatorWrapper>
      <div className="indicator-list" ref={indicatorRef}>
        {props.children}
      </div>
    </IndicatorWrapper>
  );
});

Indicator.propTypes = {
  currentIndex: PropTypes.number,
};

export default Indicator;
