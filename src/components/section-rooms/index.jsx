import PropTypes from "prop-types";
import React, { memo } from "react";

import RoomItem from "@/components/room-item";
import { RoomsWrapper } from "./style";

// 将RoomList组件抽离出来，专门负责渲染房间列表
const RoomList = memo((props) => {
  const { roomList } = props;
  return (
    <RoomsWrapper>
      { roomList?.list?.slice(0, 8).map((item) => (
        <RoomItem itemData={item} key={item.id} />
      ))}
    </RoomsWrapper>
  );
});

RoomList.propTypes = {
  roomList: PropTypes.object,
};

export default RoomList;
