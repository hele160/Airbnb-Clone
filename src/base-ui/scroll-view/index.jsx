import PropTypes from "prop-types";
import React, { memo, useEffect ,useState, useRef} from "react";
import { ScrollViewWrapper } from "./style";

const ScrollView = memo((props) => {
  // 记录按钮的显示状态
  const [showBtn, setShowBtn] = useState(false);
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
    setShowBtn( totalDistance > 0);
    totalDistanceRef.current = totalDistance;
  }, [props.children]);

  //右侧按钮的点击事件，每次点击按钮，positionIndex加1，滚动内容向左滚动一个clientWidth的距离
  function rightClickHandle() {
    const newIndex = positionIndex + 1;
    const newEl = scrollContentRef.current.children[newIndex]
    const newOffsetLeft = newEl.offsetLeft;
    scrollContentRef.current.style.transform = `translate(-${newOffsetLeft}px)`;
    setPositionIndex(newIndex);
    // 是否继续显示右侧的按钮
    setShowBtn(totalDistanceRef.current > newOffsetLeft);
  }

  return (
    <ScrollViewWrapper>
      <button >左边按钮</button>
      {showBtn && <button onClick={rightClickHandle}>右边按钮</button> }

      <div className="scroll-content" ref={scrollContentRef}>
        {props.children}
      </div>
    </ScrollViewWrapper>
  );
});

ScrollView.propTypes = {};

export default ScrollView;
