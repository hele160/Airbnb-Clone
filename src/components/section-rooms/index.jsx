import PropTypes from "prop-types";
import React, { memo } from "react";

import RoomItem from "@/components/room-item";
import { RoomsWrapper } from "./style";

// 将RoomList组件抽离出来，专门负责渲染房间列表
const RoomList = memo((props) => {
  const { roomList, itemWidth } = props;
  return (
    <RoomsWrapper>
      { roomList?.slice(0, 8).map((item) => (
        <RoomItem itemData={item} key={item.id} itemWidth={itemWidth} />
      ))}
    </RoomsWrapper>
  );
});

RoomList.propTypes = {
  roomList: PropTypes.object,
  itemWidth: PropTypes.string,
};

export default RoomList;
