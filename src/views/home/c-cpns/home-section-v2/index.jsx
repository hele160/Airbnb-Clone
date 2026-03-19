import PropTypes from "prop-types";
import React, { memo, useState, useCallback } from "react";

import { SectionV2Wrapper } from "./style";
import SectionHeader from "@/components/section-header";
import RoomList from "@/components/section-rooms";
import SectionTabs from "@/components/section-tabs";
import SectionFooter from "@/components/section-footer";

const HomeSectioinV2 = memo((props) => {
  const { infoData } = props;
  
  // 子组件传过来的数据，当前选中的tab项
  const [name, setName] = useState(infoData.dest_address?.[0].name)
  // 数据转换
  const tabNames = infoData.dest_address?.map(item => item.name)
  const tabClickHandle = useCallback(function (item) {
    setName(item)
  },[])
  return (
    <SectionV2Wrapper>
      <SectionHeader
        title={infoData.title}
        subtitle={infoData.subtitle}
      ></SectionHeader>
      <SectionTabs tabNames={tabNames} tabClick={tabClickHandle} />
      <RoomList
        roomList={infoData?.dest_list?.[name]}
        itemWidth="33.3333%"
      />
      <SectionFooter name={name} />
    </SectionV2Wrapper>
  );
});

HomeSectioinV2.propTypes = {
  infoData: PropTypes.object,
};

export default HomeSectioinV2;
