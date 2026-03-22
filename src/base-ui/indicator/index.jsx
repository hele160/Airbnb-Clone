import PropTypes from "prop-types";
import React, { memo, useEffect, useRef } from "react";
import { IndicatorWrapper } from "./style";

const Indicator = memo((props) => {
  const { currentIndex } = props;
  const indicatorRef = useRef();
  useEffect(() => {
    // 获取indicator-list中的子元素的偏移量和宽度
    const indicatorEl = indicatorRef.current.children?.[currentIndex];
    const itemOffsetLeft = indicatorEl.offsetLeft;
    const itemWidth = indicatorEl.clientWidth;
    const scrollWidth = indicatorRef.current.scrollWidth;
    // 获取indicator-list的宽度
    const contentWidth = indicatorRef.current.clientWidth;
    // 获取cerrentIndex对应的元素要滚动的距离
    let distance = itemOffsetLeft - (contentWidth - itemWidth) * 0.5;
    if(distance > 0) distance = 0 

    const maxDistance = scrollWidth - contentWidth;
    if (distance > maxDistance) distance = maxDistance;
    indicatorRef.current.style.transform = `translate(${-distance}px)`;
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
