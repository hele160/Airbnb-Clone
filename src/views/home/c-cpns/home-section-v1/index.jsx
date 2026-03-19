import PropTypes from "prop-types";
import React, { memo } from "react";

import RoomList from "@/components/section-rooms";
import SectionHeader from "@/components/section-header";
import { SectionV1Wrapper } from "./style";
import SectionFooter from "@/components/section-footer";

// home页面显示的第一种板块
const HomeSectionV1 = memo((props) => {
  const { infoData } = props;
  return (
    <SectionV1Wrapper>
      <SectionHeader title={infoData.title}>
        <h2>{infoData.title}</h2>
      </SectionHeader>
      <RoomList roomList={infoData.list} itemWidth="25%" />
      <SectionFooter />
    </SectionV1Wrapper>
  );
});

HomeSectionV1.propTypes = {
  infoData: PropTypes.object,
};

export default HomeSectionV1;
