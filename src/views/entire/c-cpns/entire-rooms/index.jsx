import PropTypes from "prop-types";
import React, { memo } from "react";
import { useSelector, shallowEqual } from "react-redux";

import RoomItem from "@/components/room-item";
import { RoomWrapper } from "./style";

const EntireRooms = memo(() => {
  const { roomList , totalCount, isLoading } = useSelector(
    (state) => ({
      roomList: state.entire.roomList,
      totalCount: state.entire.totalCount,
      isLoading: state.entire.isLoading,
    }),
    shallowEqual,
  );
  return (
    <RoomWrapper>
      <h2>共{ totalCount }处房源</h2>
      <div className="list">
        {roomList?.map((item) => {
          return <RoomItem itemData={item} key={item._id} itemWidth="20%" />;
        })}
      </div>
     {isLoading && <div className="cover"></div> } 
    </RoomWrapper>
  );
});

EntireRooms.propTypes = {};

export default EntireRooms;
