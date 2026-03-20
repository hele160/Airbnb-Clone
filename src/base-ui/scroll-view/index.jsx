import PropTypes from "prop-types";
import React, { memo, useEffect, useState, useRef } from "react";
import { ScrollViewWrapper } from "./style";
import IconArrowLeft from "@/assets/svg/icon-arrow-left";
import IconArrowRight from "@/assets/svg/icon-arrow-right";

const ScrollView = memo((props) => {
  // 记录右边按钮的显示状态
  const [showRight, setShowRight] = useState(false);
  // 记录左边按钮的显示状态
  const [showLeft, setShowLeft] = useState(false);
  // 记录当前滚动的位置
  const [positionIndex, setPositionIndex] = useState(0);
  // 使用useRef记录tatalDistance的值
  const totalDistanceRef = useRef();

  // 组件渲染完毕，判断是否显示按钮
  const scrollContentRef = useRef();

  useEffect(() => {
    // 一共可以滚动的宽度
    const scrollWidth = scrollContentRef.current.scrollWidth;
    // 本身占据的宽度
    const clientWidth = scrollContentRef.current.clientWidth;
    const totalDistance = scrollWidth - clientWidth;

    // 获取当前实际的偏移量（通过之前保存的索引找到对应的元素）
    const currentEl = scrollContentRef.current.children[positionIndex];
    const currentOffsetLeft = currentEl ? currentEl.offsetLeft : 0;

    // 只有当“总可滚距离”大于“当前已滚距离”时，才显示右边
    setShowRight(totalDistance > currentOffsetLeft);

    // 只有当“当前已滚距离”大于 0 时，才显示左边
    setShowLeft(currentOffsetLeft > 0);

    totalDistanceRef.current = totalDistance;
  }, [props.children, positionIndex]);

  function controlClickHandle(isRight) {
    const newIndex = isRight ? positionIndex + 1 : positionIndex - 1;
    const newEl = scrollContentRef.current.children[newIndex];
    const newOffsetLeft = newEl.offsetLeft;
    scrollContentRef.current.style.transform = `translate(-${newOffsetLeft}px)`;
    setPositionIndex(newIndex);
    // 是否继续显示右侧的按钮
    setShowRight(totalDistanceRef.current > newOffsetLeft);
    setShowLeft(newOffsetLeft > 0);
  }

  return (
    <ScrollViewWrapper>
      {showLeft && (
        <div className="control left" onClick={() => controlClickHandle(false)}>
          <IconArrowLeft />
        </div>
      )}
      {showRight && (
        <div className="control right" onClick={() => controlClickHandle(true)}>
          <IconArrowRight />
        </div>
      )}

      <div className="scroll">
        <div className="scroll-content" ref={scrollContentRef}>
          {props.children}
        </div>
      </div>
    </ScrollViewWrapper>
  );
});

ScrollView.propTypes = {};

export default ScrollView;
