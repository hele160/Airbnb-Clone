import { memo } from "react";
import DetailPictures from "./c-cpns/detail-pictures";
import DetailInfos from "./c-cpns/detail-infos";
import { DetailWrapper } from "./style";

const Detail = memo(() => {
  return (
    <DetailWrapper>
      <DetailPictures />
      <DetailInfos />
    </DetailWrapper>
  );
});

export default Detail;
