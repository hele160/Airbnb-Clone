import PropTypes from "prop-types";
import React, { memo, useCallback } from "react";
import { useSelector, shallowEqual, useDispatch } from "react-redux";

import RoomItem from "@/components/room-item";
import { RoomWrapper } from "./style";
import { useNavigate } from "react-router-dom";
import { changeDetailInfoAction } from "@/store/modules/detial";

const EntireRooms = memo(() => {
  const { roomList , totalCount, isLoading } = useSelector(
    (state) => ({
      roomList: state.entire.roomList,
      totalCount: state.entire.totalCount,
      isLoading: state.entire.isLoading,
    }),
    shallowEqual,
  );

  
  // 点击触发跳转事件
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const itemClickHandle = useCallback( (itemData) => {
    dispatch(changeDetailInfoAction(itemData))
    navigate("/detail")
  },[navigate,dispatch])
  

  return (
    <RoomWrapper>
      <h2>共{ totalCount }处房源</h2>
      <div className="list">
        {roomList?.map((item) => {
          return <RoomItem itemData={item} key={item._id} itemWidth="20%" itemClick = { itemClickHandle } />;
        })}
      </div>
     {isLoading && <div className="cover"></div> } 
    </RoomWrapper>
  );
});

EntireRooms.propTypes = {};

export default EntireRooms;
