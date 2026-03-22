import PropTypes from "prop-types";
import { memo, useRef, useState } from "react";
import { Carousel } from "antd";
import Rating from "@mui/material/Rating";

import { RoomItemWrapper } from "./style";
import IconArrowLeft from "@/assets/svg/icon-arrow-left";
import IconArrowRight from "@/assets/svg/icon-arrow-right";
import Indicator from "@/base-ui/indicator";
import classNames from "classnames";

const RoomItem = memo((props) => {
  const { itemData, itemWidth = "25%", itemClick } = props;
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef();

  // 点击左右按钮时，更新索引以便于传到Indicator组件中
  function onClickBtnHandle(isLeft = true, event) {
    isLeft ? sliderRef.current.prev() : sliderRef.current.next();

    // 更新最新的索引
    let newIndex = isLeft ? currentIndex - 1 : currentIndex + 1;
    const lastIndex = itemData.picture_urls.length - 1;
    if (newIndex < 0) newIndex = lastIndex;
    if (newIndex > lastIndex) newIndex = 0;
    setCurrentIndex(newIndex);

    // 阻止事件冒泡
    event.stopPropagation();
  }
  function itemClickHandle() {
    if(itemClick) itemClick(itemData)
  }

  const sliderElement = (
    <div className="slider">
      <div className="control">
        <div className="btn left" onClick={(e) => onClickBtnHandle(true,e)}>
          <IconArrowLeft width="30" height="30" />
        </div>
        <div className="btn right" onClick={(e) => onClickBtnHandle(false,e)}>
          <IconArrowRight width="30" height="30" />
        </div>
      </div>
      <div className="indicator">
        <Indicator currentIndex={currentIndex}>
          {itemData?.picture_urls?.map((item, index) => {
            return (
              <div className="dot-item" key={item}>
                <span
                  className={classNames("dot", {
                    active: index === currentIndex,
                  })}
                ></span>
              </div>
            );
          })}
        </Indicator>
      </div>
      <Carousel dots={false} ref={sliderRef}>
        {itemData?.picture_urls?.map((item) => {
          return (
            <div className="cover" key={item}>
              <img src={item} alt="picture" />
            </div>
          );
        })}
      </Carousel>
    </div>
  );

  const pictureElement = (
    <div className="cover">
      <img src={itemData.picture_url} alt="" />
    </div>
  );

  return (
    <RoomItemWrapper
      $verifyColor={itemData?.verify_info?.text_color || "#39576a"}
      $itemWidth={itemWidth}
      onClick={itemClickHandle}
    >
      <div className="inner">
        {/* 通过判断是否存在picture_urls显示主页或Entire页面 */}
        {!itemData.picture_urls ? pictureElement : sliderElement}

        <div className="desc">
          {itemData.verify_info?.messages?.join(" · ")}
        </div>
        <div className="name">{itemData.name}</div>
        <div className="price">¥{itemData.price} / 晚 </div>
        <div className="bottom">
          <Rating
            value={itemData.star_rating ?? 4.2}
            precision={0.1}
            readOnly
            sx={{ fontSize: "12px", color: "red" }}
          />
          <span className="count">{itemData.reviews_count}</span>
          <span className="extra">
            {itemData?.bottom_info?.content && "·"}
            {itemData?.bottom_info?.content}
          </span>
        </div>
      </div>
    </RoomItemWrapper>
  );
});

RoomItem.propTypes = {
  itemData: PropTypes.object,
};

export default RoomItem;
