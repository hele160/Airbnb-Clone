import PropTypes from "prop-types";
import React, { memo, useRef } from "react";
import { Carousel } from "antd";
import Rating from "@mui/material/Rating";

import { RoomItemWrapper } from "./style";
import IconArrowLeft from "@/assets/svg/icon-arrow-left";
import IconArrowRight from "@/assets/svg/icon-arrow-right";

const RoomItem = memo((props) => {
  const { itemData, itemWidth = "25%" } = props;

  const sliderRef = useRef()
  function onClickBtnHandle(isLeft = true) {
    isLeft ? sliderRef.current.prev() : sliderRef.current.next()
  }

  return (
    <RoomItemWrapper
      $verifyColor={itemData?.verify_info?.text_color || "#39576a"}
      $itemWidth={itemWidth}
    >
      <div className="inner">
        <div className="slider">
          <div className="control">
            <div className="btn left" onClick={()=>onClickBtnHandle(true)}>
              <IconArrowLeft width="30" height="30" />
            </div>
            <div className="btn right" onClick={()=>onClickBtnHandle(false)}>
              <IconArrowRight width="30" height="30" />
            </div>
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
