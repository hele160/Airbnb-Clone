import { memo, useState } from "react";
import { shallowEqual, useSelector } from "react-redux";
import { PicturesWrapper } from "./style";
import PictureBrowser from "@/base-ui/picture-browser";

const DetailPictures = memo(() => {
  // 判断图片浏览器显示状态
  const [showBrowser, setShowBrowser] = useState(false);

  const { detailInfo } = useSelector((state) => ({
    detailInfo: state.detail.detailInfo,
  }), shallowEqual);
  return (
    <PicturesWrapper>
      <div className="pictures">
        <div className="left">
          <div className="item" onClick={() => setShowBrowser(true)} >
            <img src={detailInfo?.picture_urls?.[0]} alt="" />
            <div className="cover"></div>
          </div>
        </div>
        <div className="right">
          {detailInfo?.picture_urls?.slice(1, 5)?.map((item) => {
            return (
              <div className="item" key={item} onClick={() => setShowBrowser(true)} >
                <img src={item} alt="" /> <div className="cover"></div>
              </div>
            );
          })}
        </div>
      </div>
      {showBrowser && (
        <PictureBrowser
          pictureUrls={detailInfo?.picture_urls}
          closeClick={() => setShowBrowser(false)}
        />
      )}
    </PicturesWrapper>
  );
});

export default DetailPictures;
